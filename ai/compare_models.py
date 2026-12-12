"""Compare candidate models using repeated CV on training data only."""
from preprocessing import load_dataset, preprocess
from sklearn.model_selection import train_test_split, RepeatedStratifiedKFold, cross_validate
from sklearn.ensemble import RandomForestClassifier
import numpy as np

try:
    from xgboost import XGBClassifier
except ImportError:
    XGBClassifier = None

RANDOM_STATE = 42


def main():
    X, y = preprocess(load_dataset("data/pcos.xlsx"))
    X_dev, _, y_dev, _ = train_test_split(
        X, y, test_size=0.15, random_state=RANDOM_STATE, stratify=y,
    )
    X_train, _, y_train, _ = train_test_split(
        X_dev, y_dev, test_size=0.15 / 0.85,
        random_state=RANDOM_STATE, stratify=y_dev,
    )
    cv = RepeatedStratifiedKFold(n_splits=5, n_repeats=2, random_state=RANDOM_STATE)
    models = {
        "Random Forest": RandomForestClassifier(
            n_estimators=150, max_depth=5, min_samples_leaf=2,
            min_samples_split=5, random_state=RANDOM_STATE,
            class_weight="balanced", n_jobs=-1,
        )
    }
    if XGBClassifier is not None:
        models["XGBoost"] = XGBClassifier(
            n_estimators=300, max_depth=4, learning_rate=0.03,
            min_child_weight=5, subsample=0.8, colsample_bytree=0.8,
            random_state=RANDOM_STATE, eval_metric="logloss", n_jobs=-1,
        )
    scoring = {"accuracy": "accuracy", "precision": "precision", "recall": "recall",
               "f1": "f1", "roc_auc": "roc_auc", "average_precision": "average_precision"}
    print("\nMODEL COMPARISON: REPEATED 5-FOLD CV ON TRAINING DATA ONLY")
    for name, model in models.items():
        results = cross_validate(model, X_train, y_train, cv=cv, scoring=scoring, n_jobs=1)
        print(f"\n{name}")
        for metric in scoring:
            values = results[f"test_{metric}"]
            print(f"{metric:20}: {np.mean(values):.4f} +/- {np.std(values, ddof=1):.4f}")


if __name__ == "__main__":
    main()
