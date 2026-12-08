import LocalizedText from "../../components/common/LocalizedText";
import React from "react";

import walkingImage from "../../assets/exercise/illustrations/walking.webp";
import walkingMove from "../../assets/exercise/illustrations/walking-move.gif";
import marchImage from "../../assets/exercise/illustrations/march.webp";
import marchMove from "../../assets/exercise/illustrations/march-move.gif";
import seatedImage from "../../assets/exercise/illustrations/seated.webp";
import seatedMove from "../../assets/exercise/illustrations/seated-move.gif";
import sitToStandImage from "../../assets/exercise/illustrations/sit-to-stand.webp";
import sitToStandMove from "../../assets/exercise/illustrations/sit-to-stand-move.gif";
import wallPushImage from "../../assets/exercise/illustrations/wall-push.webp";
import wallPushMove from "../../assets/exercise/illustrations/wall-push-move.gif";
import bridgeImage from "../../assets/exercise/illustrations/bridge.webp";
import bridgeMove from "../../assets/exercise/illustrations/bridge-move.gif";
import sideStretchImage from "../../assets/exercise/illustrations/side-stretch.webp";
import sideStretchMove from "../../assets/exercise/illustrations/side-stretch-move.gif";
import catCowImage from "../../assets/exercise/illustrations/cat-cow.webp";
import catCowMove from "../../assets/exercise/illustrations/cat-cow-move.gif";
import birdDogImage from "../../assets/exercise/illustrations/bird-dog.webp";
import birdDogMove from "../../assets/exercise/illustrations/bird-dog-move.gif";
import breathingImage from "../../assets/exercise/illustrations/breathing.webp";
import breathingMove from "../../assets/exercise/illustrations/breathing-move.gif";
import prenatalImage from "../../assets/exercise/illustrations/prenatal.webp";
import prenatalMove from "../../assets/exercise/illustrations/prenatal-move.gif";
import hijabWalkingImage from "../../assets/exercise/illustrations/hijab-walking.webp";
import hijabWalkingMove from "../../assets/exercise/illustrations/hijab-walking-move.gif";
import postpartumBreathingImage from "../../assets/exercise/illustrations/postpartum-breathing.webp";
import postpartumBreathingMove from "../../assets/exercise/illustrations/postpartum-breathing-move.gif";
import forwardFoldImage from "../../assets/exercise/illustrations/forward-fold.webp";
import forwardFoldMove from "../../assets/exercise/illustrations/forward-fold-move.gif";
import shoulderMobilityImage from "../../assets/exercise/illustrations/shoulder-mobility.webp";
import shoulderMobilityMove from "../../assets/exercise/illustrations/shoulder-mobility-move.gif";
import sideLegRaiseImage from "../../assets/exercise/illustrations/side-leg-raise.webp";
import sideLegRaiseMove from "../../assets/exercise/illustrations/side-leg-raise-move.gif";

const illustrations = {
  walking: { image: walkingImage, animation: walkingMove, alt: "Woman in modest workout clothes walking" },
  march: { image: marchImage, animation: marchMove, alt: "Woman in modest workout clothes marching in place" },
  seated: { image: seatedImage, animation: seatedMove, alt: "Woman doing a seated leg exercise" },
  "sit-to-stand": { image: sitToStandImage, animation: sitToStandMove, alt: "Woman practising a supported sit to stand" },
  "wall-push": { image: wallPushImage, animation: wallPushMove, alt: "Woman doing a wall push up" },
  bridge: { image: bridgeImage, animation: bridgeMove, alt: "Woman doing a glute bridge on a mat" },
  stretch: { image: sideStretchImage, animation: sideStretchMove, alt: "Woman doing a standing side stretch" },
  "side-stretch": { image: sideStretchImage, animation: sideStretchMove, alt: "Woman doing a standing side stretch" },
  "cat-cow": { image: catCowImage, animation: catCowMove, alt: "Woman doing the cat cow movement" },
  "bird-dog": { image: birdDogImage, animation: birdDogMove, alt: "Woman doing the bird dog exercise" },
  breathing: { image: breathingImage, animation: breathingMove, alt: "Woman practising a calm breathing exercise" },
  prenatal: { image: prenatalImage, animation: prenatalMove, alt: "Pregnant woman doing a gentle seated stretch" },
  "postpartum-breathing": { image: postpartumBreathingImage, animation: postpartumBreathingMove, alt: "Woman practising gentle postpartum breathing" },
  "forward-fold": { image: forwardFoldImage, animation: forwardFoldMove, alt: "Woman doing a gentle forward fold" },
  "shoulder-mobility": { image: shoulderMobilityImage, animation: shoulderMobilityMove, alt: "Woman doing seated shoulder mobility" },
  "side-leg-raise": { image: sideLegRaiseImage, animation: sideLegRaiseMove, alt: "Woman doing a supported side leg raise" },
  "hijab-walking": { image: hijabWalkingImage, animation: hijabWalkingMove, alt: "Hijabi woman walking in modest workout clothes" },
};

export default function ExerciseIllustration({ type = "stretch", title = "Exercise demonstration", large = false }) {
  const illustration = illustrations[type] || illustrations.stretch;

  return (
    <div
      className={`group relative isolate overflow-hidden rounded-2xl ${large ? "h-64 bg-[#DDF4E8] sm:h-72" : "h-36 bg-[#F9DDE8] sm:h-40"}`}
    >
      <img
        src={illustration.image}
        alt={`${title}: ${illustration.alt}`}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-contain p-1"
      />
      {!large && (
        <>
          <img
            src={illustration.animation}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-contain p-1 opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-within:opacity-100"
          />
          <span className="pointer-events-none absolute bottom-2 right-2 rounded-full bg-white/90 px-2.5 py-1 text-[9px] font-semibold text-[#8D4264] shadow-sm opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100">
            <LocalizedText text={"Moving preview"} leading={""} trailing={" "} /></span>
        </>
      )}
    </div>
  );
}
