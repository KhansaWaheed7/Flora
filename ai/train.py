"""Train and evaluate Flora's PCOS screening model with leakage-aware splits."""
from __future__ import annotations

import json
import os
import joblib
import numpy as np
import pandas as pd

from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import (
    accuracy_score, precision_score, recall_score, f1_score, fbeta_score,
    roc_auc_score, average_precision_score, balanced_accuracy_score,
    matthews_corrcoef, confusion_matrix, classification_report, roc_curve,
    brier_score_loss,
)
from sklearn.model_selection import (
    train_test_split, RepeatedStratifiedKFold, cross_validate,
)
from preprocessing import load_dataset, preprocess, FEATURE_COLUMNS, TARGET_COLUMN

try:
    from xgboost import XGBClassifier
except ImportError:
    XGBClassifier = None

RANDOM_STATE = 42
TEST_SIZE = 0.15
VALIDATION_SIZE = 0.15


def choose_threshold(y_true, probabilities):
    """Choose Youden-J threshold using validation data only (not a clinical threshold)."""
    fpr, tpr, thresholds = roc_curve(y_true, probabilities)
    valid = np.isfinite(thresholds)
    if not np.any(valid):
        return 0.5
    scores = tpr[valid] - fpr[valid]
    return float(thresholds[valid][int(np.argmax(scores))])


def calculate_metrics(y_true, probabilities, threshold):
    predictions = (probabilities >= threshold).astype(int)
    tn, fp, fn, tp = confusion_matrix(y_true, predictions, labels=[0, 1]).ravel()
    return {
        "threshold": float(threshold),
        "accuracy": float(accuracy_score(y_true, predictions)),
        "precision": float(precision_score(y_true, predictions, zero_division=0)),
        "sensitivity_recall": float(recall_score(y_true, predictions, zero_division=0)),
        "specificity": float(tn / (tn + fp)) if (tn + fp) else 0.0,
        "f1": float(f1_score(y_true, predictions, zero_division=0)),
        "f2": float(fbeta_score(y_true, predictions, beta=2, zero_division=0)),
        "balanced_accuracy": float(balanced_accuracy_score(y_true, predictions)),
        "mcc": float(matthews_corrcoef(y_true, predictions)),
        "roc_auc": float(roc_auc_score(y_true, probabilities)),
        "pr_auc_average_precision": float(average_precision_score(y_true, probabilities)),
        "brier_score": float(brier_score_loss(y_true, probabilities)),
        "confusion_matrix": {"tn": int(tn), "fp": int(fp), "fn": int(fn), "tp": int(tp)},
        "classification_report": classification_report(
            y_true, predictions, labels=[0, 1], target_names=["No PCOS", "PCOS"],
            zero_division=0, output_dict=True,
        ),
    }


def bootstrap_metric_intervals(y_true, probabilities, threshold, n_bootstrap=2000, seed=42):
    """Descriptive percentile intervals for this holdout; not external validation."""
    rng = np.random.default_rng(seed)
    y = np.asarray(y_true)
    p = np.asarray(probabilities)
    n = len(y)
    samples = {k: [] for k in ("accuracy", "sensitivity_recall", "specificity", "f1", "roc_auc")}
    for _ in range(n_bootstrap):
        idx = rng.integers(0, n, n)
        yb, pb = y[idx], p[idx]
        if len(np.unique(yb)) < 2:
            continue
        m = calculate_metrics(yb, pb, threshold)
        for key in samples:
            samples[key].append(m[key])
    return {
        key: {"lower_95": float(np.percentile(vals, 2.5)),
              "upper_95": float(np.percentile(vals, 97.5)),
              "bootstrap_samples": len(vals)}
        for key, vals in samples.items() if vals
    }



def subgroup_test_summary(X_test, y_test, probabilities, threshold):
    """Descriptive subgroup checks on the locked test set; small groups are flagged."""
    frame = X_test.copy()
    frame["target"] = np.asarray(y_test)
    frame["probability"] = np.asarray(probabilities)
    frame["prediction"] = (frame["probability"] >= threshold).astype(int)
    frame["age_group"] = np.where(frame["Age (yrs)"] < 30, "age_under_30", "age_30_plus")
    frame["bmi_group"] = np.where(frame["BMI"] < 25, "bmi_under_25", "bmi_25_plus")
    output = {}
    for group_column in ("age_group", "bmi_group"):
        for group_name, subset in frame.groupby(group_column):
            n = len(subset)
            positives = int((subset["target"] == 1).sum())
            negatives = int((subset["target"] == 0).sum())
            if positives and negatives:
                tn, fp, fn, tp = confusion_matrix(
                    subset["target"], subset["prediction"], labels=[0, 1]
                ).ravel()
                metrics = {
                    "accuracy": float(accuracy_score(subset["target"], subset["prediction"])),
                    "sensitivity_recall": float(tp / (tp + fn)) if tp + fn else None,
                    "specificity": float(tn / (tn + fp)) if tn + fp else None,
                }
            else:
                metrics = None
            output[group_name] = {
                "n": int(n), "pcos_positive": positives, "pcos_negative": negatives,
                "metrics": metrics,
                "interpretation_warning": "Descriptive only; subgroup sample is small and is not evidence of fairness or clinical generalizability." if n < 30 else "Descriptive only; not evidence of fairness or clinical generalizability.",
            }
    return output


def build_candidate_models():
    candidates = {
        "Random Forest": RandomForestClassifier(
            n_estimators=150, max_depth=5, min_samples_leaf=2,
            min_samples_split=5, class_weight="balanced",
            random_state=RANDOM_STATE, n_jobs=1,
        )
    }
    if XGBClassifier is not None:
        candidates["XGBoost"] = XGBClassifier(
            n_estimators=150, max_depth=4, learning_rate=0.03,
            min_child_weight=5, subsample=0.8, colsample_bytree=0.8,
            random_state=RANDOM_STATE, eval_metric="logloss", n_jobs=1,
        )
    return candidates


def main():
    df = load_dataset("data/pcos.xlsx")
    X, y, audit = preprocess(df, return_audit=True)

    # Hold out test first. It is not used for fitting, CV, selection or threshold tuning.
    X_dev, X_test, y_dev, y_test = train_test_split(
        X, y, test_size=TEST_SIZE, random_state=RANDOM_STATE, stratify=y,
    )
    val_relative = VALIDATION_SIZE / (1 - TEST_SIZE)
    X_train, X_val, y_train, y_val = train_test_split(
        X_dev, y_dev, test_size=val_relative, random_state=RANDOM_STATE,
        stratify=y_dev,
    )

    # Repeated stratified CV gives a more informative stability estimate than one 5-fold run.
    cv = RepeatedStratifiedKFold(n_splits=5, n_repeats=2, random_state=RANDOM_STATE)
    scoring = {
        "accuracy": "accuracy", "precision": "precision", "recall": "recall",
        "f1": "f1", "roc_auc": "roc_auc", "average_precision": "average_precision",
    }
    candidate_cv = {}
    candidate_models = build_candidate_models()
    for candidate_name, candidate_model in candidate_models.items():
        cv_results = cross_validate(
            candidate_model, X_train, y_train, cv=cv, scoring=scoring,
            n_jobs=1, return_train_score=False,
        )
        candidate_cv[candidate_name] = {
            metric: {"mean": float(np.mean(cv_results[f"test_{metric}"])),
                     "std": float(np.std(cv_results[f"test_{metric}"], ddof=1)),
                     "folds": int(len(cv_results[f"test_{metric}"]))}
            for metric in scoring
        }

    # Predeclared screening-oriented selection: highest mean recall first,
    # then ROC-AUC as tie-breaker. The validation/test partitions are not used.
    selected_model_name = max(
        candidate_cv,
        key=lambda name: (candidate_cv[name]["recall"]["mean"], candidate_cv[name]["roc_auc"]["mean"]),
    )
    model = candidate_models[selected_model_name]
    cv_summary = candidate_cv[selected_model_name]
    model.fit(X_train, y_train)
    val_prob = model.predict_proba(X_val)[:, 1]
    threshold = choose_threshold(y_val, val_prob)
    val_metrics = calculate_metrics(y_val, val_prob, threshold)

    # The final test partition is evaluated once after the model and threshold are locked.
    test_prob = model.predict_proba(X_test)[:, 1]
    test_metrics = calculate_metrics(y_test, test_prob, threshold)
    test_intervals = bootstrap_metric_intervals(y_test, test_prob, threshold)
    subgroup_summary = subgroup_test_summary(X_test, y_test, test_prob, threshold)

    split_summary = {
        name: {"total": int(len(labels)), "no_pcos": int((labels == 0).sum()),
              "pcos": int((labels == 1).sum())}
        for name, labels in [("train", y_train), ("validation", y_val), ("test", y_test)]
    }

    os.makedirs("data_splits", exist_ok=True)
    for name, split_X, split_y in [
        ("train", X_train, y_train), ("validation", X_val, y_val),
        ("test", X_test, y_test),
    ]:
        out = split_X.copy()
        out.insert(0, "source_row_index", out.index)
        out[TARGET_COLUMN] = split_y
        out.to_csv(f"data_splits/{name}.csv", index=False)

    os.makedirs("models", exist_ok=True)
    model_data = {
        "model": model,
        "features": FEATURE_COLUMNS,
        "feature_ranges": {c: {"min": float(X_train[c].min()), "max": float(X_train[c].max())}
                           for c in FEATURE_COLUMNS},
        "threshold": threshold,
        "validation_metrics": val_metrics,
        "training_protocol": "70/15/15 stratified split; repeated 5-fold CV (2 repeats) on training only; threshold selected on validation only",
        "selected_model_name": selected_model_name,
        "excluded_features": {"Cycle length(days)": "Source values 0..12 cannot be reconciled with Flora's cycle length in days; excluded pending source-definition verification."},
        "random_state": RANDOM_STATE,
    }
    joblib.dump(model_data, "models/pcos_model.pkl")

    report = {
        "dataset_audit": audit,
        "split_summary": split_summary,
        "candidate_model_cross_validation_on_training_only": candidate_cv,
        "model_selection_rule": "Highest mean recall across repeated training-only CV; ROC-AUC used as tie-breaker. This prioritizes missed-case reduction for a screening prototype and is not a clinically approved utility function.",
        "selected_model_name": selected_model_name,
        "selected_model_cross_validation": cv_summary,
        "selected_threshold_from_validation": threshold,
        "threshold_selection_method": "Youden J on validation partition; research operating point only, not clinically established",
        "validation_metrics": val_metrics,
        "final_unseen_test_metrics": test_metrics,
        "final_test_bootstrap_95_percentile_intervals": test_intervals,
        "final_test_subgroup_checks": subgroup_summary,
        "limitations": [
            "Internal random holdout only; no independent external clinical validation dataset was supplied.",
            "The source workbook contains only 541 rows and the test set is small; estimates are uncertain.",
            "Cycle length(days) was excluded because source values 0..12 do not match the units expected from Flora's cycle tracker.",
            "This is a research/educational screening prototype, not a diagnostic or clinically validated tool.",
        ],
        "important_note": "Do not tune against the final test partition. If model decisions change after reviewing test results, obtain a new untouched test cohort for a fresh final evaluation.",
    }
    with open("models/pcos_evaluation.json", "w", encoding="utf-8") as f:
        json.dump(report, f, indent=2)

    print("\n========== FLORA PCOS MODEL EVALUATION ==========")
    print(f"Rows after cleaning/deduplication: {len(y)}")
    print(f"Missing selected rows removed: {audit['rows_removed_for_missing_selected_values']}")
    print(f"Duplicate records removed: {audit['duplicate_rows_removed_before_splitting']}")
    print("\nDATA SPLITS")
    for name, vals in split_summary.items():
        print(f"{name.title():12}: {vals['total']} (No PCOS={vals['no_pcos']}, PCOS={vals['pcos']})")
    print("\nCANDIDATE MODEL COMPARISON (REPEATED 5-FOLD CV; TRAINING ONLY)")
    for candidate_name, metrics in candidate_cv.items():
        print(f"\n{candidate_name}")
        for metric, vals in metrics.items():
            print(f"{metric:20}: {vals['mean']:.4f} +/- {vals['std']:.4f}")
    print(f"\nSelected model (recall first, ROC-AUC tie-break): {selected_model_name}")
    print(f"Validation-selected threshold (Youden J): {threshold:.4f}")
    for section, metrics in [("VALIDATION", val_metrics), ("FINAL UNSEEN TEST", test_metrics)]:
        print(f"\n========== {section} ==========")
        for metric in ["accuracy", "precision", "sensitivity_recall", "specificity", "f1", "f2",
                       "balanced_accuracy", "mcc", "roc_auc", "pr_auc_average_precision", "brier_score"]:
            print(f"{metric:28}: {metrics[metric]:.4f}")
        print("Confusion matrix (TN, FP, FN, TP):", metrics["confusion_matrix"])
    print("\nSaved model, evaluation report and train/validation/test CSV files.")
    print("The held-out test scores are not evidence of external clinical validation.")


if __name__ == "__main__":
    main()
