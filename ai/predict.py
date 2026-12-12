"""Prediction service for the Flora PCOS screening prototype."""
import joblib
import pandas as pd
import shap

model_data = joblib.load("models/pcos_model.pkl")
model = model_data["model"]
feature_names = model_data["features"]
feature_ranges = model_data.get("feature_ranges", {})
SCREENING_THRESHOLD = float(model_data.get("threshold", 0.5))
explainer = shap.TreeExplainer(model)

FEATURE_LABELS = {
    "Age (yrs)": "Age",
    "BMI": "BMI",
    "Cycle(R/I)": "Irregular menstrual cycles",
    "Weight gain(Y/N)": "Weight gain",
    "Pimples(Y/N)": "Acne",
    "Hair loss(Y/N)": "Hair loss",
    "hair growth(Y/N)": "Excessive hair growth",
    "Skin darkening (Y/N)": "Dark skin patches",
    "Reg.Exercise(Y/N)": "Regular exercise",
    "Fast food (Y/N)": "Frequent fast-food consumption",
}


def predict(features):
    """Return a screening estimate. The probability is not diagnostic certainty."""
    missing = [name for name in feature_names if name not in features]
    if missing:
        raise ValueError(f"Missing model input features: {missing}")
    df = pd.DataFrame([{name: features[name] for name in feature_names}], columns=feature_names)
    df = df.astype(float)
    warnings = []
    for feature in feature_names:
        value = float(df.iloc[0][feature])
        bounds = feature_ranges.get(feature)
        if bounds and not (bounds["min"] <= value <= bounds["max"]):
            warnings.append(
                f"{FEATURE_LABELS.get(feature, feature)} is outside the training-data range "
                f"({bounds['min']:.2f} to {bounds['max']:.2f}); this estimate may be unreliable."
            )

    probability = float(model.predict_proba(df)[0][1])
    positive = probability >= SCREENING_THRESHOLD
    # Retain legacy risk field for existing clients, but make its meaning explicit.
    risk = "High" if probability >= 0.70 else ("Medium" if positive else "Low")

    shap_values = explainer.shap_values(df)
    if isinstance(shap_values, list):
        values = shap_values[1][0]
    elif getattr(shap_values, "ndim", 0) == 3:
        values = shap_values[0, :, 1]
    else:
        values = shap_values[0]

    contributions = sorted(zip(feature_names, values), key=lambda item: abs(item[1]), reverse=True)
    top_factors = []
    for feature, contribution in contributions[:4]:
        top_factors.append({
            "factor": FEATURE_LABELS.get(feature, feature),
            "impact": "positive" if contribution > 0 else "negative",
            "shapValue": round(float(contribution), 4),
        })

    # Keep the existing response keys for backward compatibility. `confidence`
    # is retained temporarily but explicitly disclaimed; clients should display
    # `probability` as a model estimate, not certainty.
    return {
        "prediction": bool(positive),
        "screeningResult": "screen_positive" if positive else "screen_negative",
        "probability": round(probability * 100, 2),
        "confidence": round(probability * 100, 2),
        "confidenceNote": "The probability is a model estimate, not diagnostic confidence or certainty.",
        "risk": risk,
        "riskNote": "Low/Medium are legacy UI labels for the model's negative/positive screening output; they are not clinically calibrated risk categories.",
        "threshold": round(SCREENING_THRESHOLD, 4),
        "topFactors": top_factors,
        "topFactorsNote": "Positive impact increases the model score; negative impact decreases it. These are model associations, not causes.",
        "dataWarnings": warnings,
        "disclaimer": "This is an experimental AI screening estimate, not a medical diagnosis. Discuss symptoms with a qualified gynecologist.",
    }
