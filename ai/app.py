from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field, ConfigDict
from predict import predict

app = FastAPI(
    title="Flora PCOS AI",
    description="Experimental PCOS screening support. Not a diagnostic service.",
    version="2.0.0",
)


class PCOSRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")

    age: int = Field(ge=18, le=60)
    bmi: float = Field(gt=0, le=80)
    # This is accepted for compatibility with Flora's current client payload,
    # but deliberately is NOT fed to the model until the source feature units
    # are reconciled. Flora's tracker range is 15..60 days.
    cycleLength: int = Field(ge=15, le=60)
    irregularPeriods: bool
    weightGain: bool
    acne: bool
    hairLoss: bool
    excessiveHairGrowth: bool
    darkSkinPatches: bool
    exercise: bool
    fastFood: bool


@app.get("/")
def home():
    return {"message": "Flora PCOS AI Running", "status": "experimental_screening_only"}


@app.post("/predict")
def prediction(data: PCOSRequest):
    features = {
        "Age (yrs)": data.age,
        "BMI": data.bmi,
        # Source encoding: 2=regular; 4/5=irregular, mapped in preprocessing.
        # API model encoding after preprocessing: 0=regular, 1=irregular.
        "Cycle(R/I)": int(data.irregularPeriods),
        "Weight gain(Y/N)": int(data.weightGain),
        "Pimples(Y/N)": int(data.acne),
        "Hair loss(Y/N)": int(data.hairLoss),
        "hair growth(Y/N)": int(data.excessiveHairGrowth),
        "Skin darkening (Y/N)": int(data.darkSkinPatches),
        "Reg.Exercise(Y/N)": int(data.exercise),
        "Fast food (Y/N)": int(data.fastFood),
    }
    try:
        result = predict(features)
        result["dataWarnings"].append(
            "Cycle length was not used by this model because the source dataset's cycle-length units are unresolved."
        )
        return result
    except (ValueError, KeyError) as exc:
        raise HTTPException(status_code=422, detail=str(exc)) from exc
