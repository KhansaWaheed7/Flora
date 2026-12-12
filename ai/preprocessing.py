"""Dataset loading, quality checks, and deterministic feature preparation."""
from __future__ import annotations

import pandas as pd

# Cycle length(days) is deliberately excluded. In the supplied workbook its
# values are 0..12, which cannot safely be interpreted as the cycle length in
# days entered by Flora users (normally around 15..60). Do not train on it until
# its source definition/unit is verified.
FEATURE_COLUMNS = [
    "Age (yrs)",
    "BMI",
    "Cycle(R/I)",
    "Weight gain(Y/N)",
    "Pimples(Y/N)",
    "Hair loss(Y/N)",
    "hair growth(Y/N)",
    "Skin darkening (Y/N)",
    "Reg.Exercise(Y/N)",
    "Fast food (Y/N)",
]
TARGET_COLUMN = "PCOS (Y/N)"
SOURCE_CYCLE_LENGTH_COLUMN = "Cycle length(days)"  # audited, not used for training

BINARY_COLUMNS = [
    "Weight gain(Y/N)", "Pimples(Y/N)", "Hair loss(Y/N)",
    "hair growth(Y/N)", "Skin darkening (Y/N)",
    "Fast food (Y/N)", "Reg.Exercise(Y/N)",
]


def load_dataset(path: str) -> pd.DataFrame:
    df = pd.read_excel(path, sheet_name="Full_new")
    df.columns = df.columns.str.strip()
    return df


def preprocess(df: pd.DataFrame, return_audit: bool = False):
    """Validate, clean, deduplicate and encode the selected source features."""
    required = FEATURE_COLUMNS + [TARGET_COLUMN, SOURCE_CYCLE_LENGTH_COLUMN]
    missing_columns = [c for c in required if c not in df.columns]
    if missing_columns:
        raise ValueError(f"Dataset is missing required columns: {missing_columns}")

    # Keep the questionable source cycle-length column for auditing only.
    selected = FEATURE_COLUMNS + [TARGET_COLUMN, SOURCE_CYCLE_LENGTH_COLUMN]
    data = df[selected].copy()
    for col in selected:
        data[col] = pd.to_numeric(data[col], errors="coerce")

    missing_rows = int(data[FEATURE_COLUMNS + [TARGET_COLUMN]].isna().any(axis=1).sum())
    data = data.dropna(subset=FEATURE_COLUMNS + [TARGET_COLUMN]).copy()

    duplicate_rows = int(data[FEATURE_COLUMNS + [TARGET_COLUMN]].duplicated().sum())
    data = data.drop_duplicates(subset=FEATURE_COLUMNS + [TARGET_COLUMN], keep="first").copy()

    cycle_values = set(data["Cycle(R/I)"].unique())
    unknown_cycle = cycle_values - {2, 4, 5}
    if unknown_cycle:
        raise ValueError(f"Unexpected Cycle(R/I) values: {sorted(unknown_cycle)}")
    data["Cycle(R/I)"] = data["Cycle(R/I)"].map({2: 0, 4: 1, 5: 1})

    for col in BINARY_COLUMNS:
        values = set(data[col].unique())
        if not values.issubset({0, 1}):
            raise ValueError(f"Column {col} must contain only 0/1; found {sorted(values)}")
        data[col] = data[col].astype(int)

    target_values = set(data[TARGET_COLUMN].unique())
    if not target_values.issubset({0, 1}):
        raise ValueError(f"Target must contain only 0/1; found {sorted(target_values)}")

    if (data["Age (yrs)"] < 18).any() or (data["Age (yrs)"] > 60).any():
        raise ValueError("Age values must be between 18 and 60 years.")
    if (data["BMI"] <= 0).any() or (data["BMI"] > 80).any():
        raise ValueError("BMI values must be greater than 0 and no more than 80.")

    X = data[FEATURE_COLUMNS].astype(float)
    y = data[TARGET_COLUMN].astype(int)

    if return_audit:
        cycle = df[SOURCE_CYCLE_LENGTH_COLUMN].dropna()
        audit = {
            "input_rows": int(len(df)),
            "rows_removed_for_missing_selected_values": missing_rows,
            "duplicate_rows_removed_before_splitting": duplicate_rows,
            "rows_after_cleaning_and_deduplication": int(len(data)),
            "duplicate_rows_remaining": int(data[FEATURE_COLUMNS + [TARGET_COLUMN]].duplicated().sum()),
            "class_counts": {str(k): int(v) for k, v in y.value_counts().sort_index().items()},
            "excluded_source_feature": SOURCE_CYCLE_LENGTH_COLUMN,
            "excluded_source_feature_min": float(cycle.min()) if len(cycle) else None,
            "excluded_source_feature_max": float(cycle.max()) if len(cycle) else None,
            "excluded_source_feature_reason": "Source values are 0..12 and are not safely interpretable as Flora cycle-length days.",
        }
        return X, y, audit
    return X, y
