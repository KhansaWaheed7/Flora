"""Audit the source PCOS workbook before training."""
import pandas as pd
from preprocessing import load_dataset, FEATURE_COLUMNS, TARGET_COLUMN, SOURCE_CYCLE_LENGTH_COLUMN

DATASET_PATH = "data/pcos.xlsx"


def main():
    df = load_dataset(DATASET_PATH)
    print("\n========== FLORA PCOS DATASET AUDIT ==========")
    print(f"Rows: {len(df)} | Columns: {len(df.columns)}")
    print("\nMissing values:")
    missing = df.isna().sum()
    print(missing[missing > 0].to_string() if missing.any() else "None")

    required = FEATURE_COLUMNS + [TARGET_COLUMN]
    absent = [c for c in required if c not in df.columns]
    if absent:
        raise ValueError(f"Missing required columns: {absent}")
    model_data = df[required].copy()
    print("\nDuplicate rows across model features + target:")
    print(int(model_data.duplicated().sum()))
    print("\nTarget distribution:")
    print(df[TARGET_COLUMN].value_counts(dropna=False).sort_index().to_string())

    print("\nFeature ranges and unique values:")
    for col in FEATURE_COLUMNS:
        s = pd.to_numeric(df[col], errors="coerce")
        print(f"{col}: min={s.min()}, max={s.max()}, unique={s.nunique(dropna=True)}")

    # The source cycle-length column is intentionally not a model feature.
    if SOURCE_CYCLE_LENGTH_COLUMN in df.columns:
        cycle = pd.to_numeric(df[SOURCE_CYCLE_LENGTH_COLUMN], errors="coerce")
        print(f"\nEXCLUDED {SOURCE_CYCLE_LENGTH_COLUMN}: min={cycle.min()}, max={cycle.max()}")
        print("Reason: values are 0..12 and their meaning/unit has not been reconciled with Flora's cycle-tracker days.")
    print("\nAudit complete. Run python train.py to clean, deduplicate, split and evaluate.")


if __name__ == "__main__":
    main()
