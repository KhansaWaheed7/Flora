# Flora AI — PCOS screening model: validation, testing and limitations

## What this folder does

This is an educational/research PCOS screening prototype. It is not a diagnostic
system and has **not** been externally or clinically validated. It must not be
used to diagnose PCOS, rule it out, or replace consultation with a gynecologist.

## Evaluation workflow

The supplied Kaggle workbook has 541 source rows. The pipeline:

1. Checks required columns, missing selected values, category encodings and basic value validity.
2. Removes one exact duplicate record across the selected model features and target **before splitting**.
3. Excludes `Cycle length(days)` from model training. In this workbook the values are 0..12, while Flora's cycle tracker supplies cycle length in days. The source definition/unit must be verified before using it as an input.
4. Makes a stratified 70% training / 15% validation / 15% test split.
5. Runs repeated stratified 5-fold cross-validation (2 repeats; 10 folds total) on the training partition only.
6. Fits the candidate Random Forest on the training partition. The validation partition selects a Youden-J operating threshold.
7. Evaluates once on the untouched test partition after model and threshold are locked.
8. Reports classification, ranking and calibration metrics plus bootstrap percentile intervals for selected test metrics.

The 70/15/15 percentages are approximate because the dataset is small and stratified splitting uses whole records.

## Run on Windows PowerShell

Use Python 3.11 or 3.12. The project previously encountered Python 3.14 reloader issues; use a stable supported runtime for this setup.

```powershell
py -3.12 -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install -r requirements.txt
python audit_dataset.py
python -m unittest discover -s tests -v
python train.py
uvicorn app:app --reload --port 8000
```

Run commands from the `ai` directory (the directory containing `train.py`). Run `python train.py` again whenever you intentionally retrain the model, before starting the API.

## Output files

- `models/pcos_model.pkl`: selected fitted model, feature names, training ranges and validation-selected threshold.
- `models/pcos_evaluation.json`: data audit, split counts, candidate-model CV results, validation metrics, final test metrics, uncertainty intervals and descriptive subgroup checks.
- `data_splits/train.csv`, `validation.csv`, `test.csv`: exact source row indices and feature/target values in each partition.

## Metrics

The report includes accuracy, precision, sensitivity/recall, specificity, F1, F2, balanced accuracy, MCC, ROC-AUC, average precision (PR-AUC), Brier score and confusion matrix. It also includes age/BMI subgroup summaries. The bootstrap intervals communicate sampling uncertainty in the small test partition; subgroup results are descriptive only. Neither replaces external validation.

## API compatibility and cycle length

`POST /predict` keeps the existing request field names. `cycleLength` is accepted in Flora's supported 15..60 day range for request compatibility, but it is **not passed into the model** because the dataset's similarly named column has unresolved 0..12 values. The response includes a `dataWarnings` message explaining this. The model currently uses age, BMI, cycle regularity and the seven binary symptom/lifestyle features.

The legacy `confidence` response field remains for client compatibility, but it is a copy of the model probability and must not be described in the UI as diagnostic certainty. Prefer the `probability` field and display the disclaimer.

## Results from the bundled run (random_state=42)

After removing one row with a missing selected value and one duplicate selected record: 539 records remain. The run produced 377 training, 81 validation and 81 test records. The final test metrics are stored in `models/pcos_evaluation.json`; do not copy old scores from a previous ZIP or assume these scores will reproduce identically across library versions.

## Limitations and what is still required

- This is **internal validation** only. Train/validation/test all come from one 541-row workbook. No independent clinical validation cohort was supplied.
- The final test partition contains only 81 records. Its metrics and bootstrap intervals are uncertain.
- The source population, data collection method, diagnostic criteria, feature definitions and label quality must be verified from the dataset's provenance before drawing medical conclusions.
- The dataset's cycle-length field is excluded pending clarification. If Flora's UI or backend expects it to influence predictions, do not assume it currently does.
- The model's threshold is selected statistically from this validation split, not from clinical utility studies or clinician-approved operating requirements.
- Demographic subgroup results and external validation on a representative population are still needed before any real-world clinical use.
- This model is a project prototype for demonstration and research, not a medically validated service.

## Important rule for reporting

Do not repeatedly adjust the model based on the final test scores and continue reporting the same test score as an unbiased final result. If you change the model after reviewing this test set, the current test set becomes development feedback. A fresh untouched test cohort is needed for a new final evaluation.

## Bundled model run summary

The bundled run selected Random Forest because its mean recall in repeated training-only CV (0.7725) exceeded XGBoost (0.6952), under the predeclared recall-first rule. XGBoost had slightly higher mean ROC-AUC (0.8869 vs 0.8830), so this is a trade-off rather than proof that Random Forest is universally better.

On the untouched 81-record test partition, the selected model achieved accuracy 0.8148, precision 0.7308, sensitivity 0.7037, specificity 0.8704, F1 0.7170 and ROC-AUC 0.8656. Its confusion matrix was TN=47, FP=7, FN=8, TP=19. In plain language, it missed 8 of the 27 PCOS-positive records in this small test partition. This is a material limitation for a screening feature and is one reason the model must remain a prototype rather than a clinical decision tool.

The test-set bootstrap percentile intervals are relatively wide; for example, sensitivity's 95% interval is approximately 0.522 to 0.867. Do not present a single test score without the test size and uncertainty context.
