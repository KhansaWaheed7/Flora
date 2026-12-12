import sys
import unittest
from pathlib import Path

AI_DIR = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(AI_DIR))

import pandas as pd
from preprocessing import load_dataset, preprocess, FEATURE_COLUMNS, SOURCE_CYCLE_LENGTH_COLUMN


class DatasetPipelineTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.raw = load_dataset(AI_DIR / "data" / "pcos.xlsx")

    def test_cycle_length_is_not_a_model_feature(self):
        self.assertNotIn(SOURCE_CYCLE_LENGTH_COLUMN, FEATURE_COLUMNS)

    def test_duplicate_rows_are_removed(self):
        X, y, audit = preprocess(self.raw, return_audit=True)
        self.assertEqual(audit["duplicate_rows_removed_before_splitting"], 1)
        self.assertEqual(len(X), len(y))
        self.assertEqual(X.duplicated().sum(), 0)

    def test_cycle_regularity_is_encoded_to_zero_one(self):
        X, _ = preprocess(self.raw)
        self.assertTrue(set(X["Cycle(R/I)"].unique()).issubset({0.0, 1.0}))

    def test_binary_features_are_zero_one(self):
        X, _ = preprocess(self.raw)
        for col in [c for c in FEATURE_COLUMNS if c not in ("Age (yrs)", "BMI", "Cycle(R/I)")]:
            self.assertTrue(set(X[col].unique()).issubset({0.0, 1.0}), col)

    def test_invalid_cycle_regularity_is_rejected(self):
        broken = self.raw.copy()
        broken.loc[broken.index[0], "Cycle(R/I)"] = 99
        with self.assertRaises(ValueError):
            preprocess(broken)


if __name__ == "__main__":
    unittest.main()
