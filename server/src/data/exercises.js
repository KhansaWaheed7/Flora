
const categories = [
  { id: "cardio", label: "Cardio", description: "Walking and low-impact movement" },
  { id: "strength", label: "Strength", description: "Build strength with bodyweight moves" },
  { id: "yoga", label: "Yoga & flexibility", description: "Gentle stretches and mobility" },
  { id: "pilates", label: "Pilates", description: "Posture and controlled movement" },
  { id: "pelvic-floor", label: "Pelvic floor", description: "Pelvic floor awareness and control" },
  { id: "pregnancy", label: "Pregnancy", description: "Prenatal movement and modifications" },
  { id: "postpartum", label: "Postpartum", description: "Gentle return-to-movement ideas" },
];

const exercises = [
  {
    id: "brisk-walking", title: "Brisk walking", category: "cardio", duration: 20,
    level: "Beginner", equipment: "Comfortable shoes", focus: ["cardio", "general", "pcos"],
    pregnancySuitable: true, postpartumSuitable: true, tags: ["Low impact", "No equipment"],
    summary: "A simple way to build daily movement at your own pace.",
    steps: ["Start with 3–5 minutes at an easy pace.", "Walk at a pace where you can still talk.", "Slow down for the final few minutes."],
    modifications: "Start with 5–10 minutes if you are new to exercise.",
    caution: "Choose a safe, even route and stay hydrated.",
    illustration: "walking",
    video: { provider: "YouTube", id: "KCe3ZS7pAC4", title: "Indoor walking workout", sourceUrl: "https://www.youtube.com/watch?v=KCe3ZS7pAC4" },
    source: { name: "WHO physical activity guidance", url: "https://www.who.int/initiatives/behealthy/physical-activity/" }
  },
  {
    id: "march-in-place", title: "March in place", category: "cardio", duration: 5,
    level: "Beginner", equipment: "None", focus: ["cardio", "general", "pcos"],
    pregnancySuitable: true, postpartumSuitable: true, tags: ["Low impact", "At home"],
    summary: "A short indoor cardio break with an easy pace.",
    steps: ["Stand tall near a stable support.", "Lift one knee, then the other, without rushing.", "Keep shoulders relaxed and breathe normally."],
    modifications: "Keep the steps small or do seated marching.",
    caution: "Stop if you feel dizzy, unsteady or unwell.",
    illustration: "march",
    video: { provider: "YouTube", id: "XIhqeDe4TLE", title: "Standing march demonstration", sourceUrl: "https://www.youtube.com/watch?v=XIhqeDe4TLE" }
  },
  {
    id: "seated-low-impact", title: "Seated low-impact routine", category: "cardio", duration: 10,
    level: "Beginner", equipment: "Stable chair", focus: ["cardio", "general"],
    pregnancySuitable: false, postpartumSuitable: true, tags: ["Chair-based", "Low impact"],
    summary: "A gentle seated movement session for days when standing exercise is difficult.",
    steps: ["Sit towards the front of a stable chair with feet supported.", "Follow the instructor's comfortable arm and leg movements.", "Pause whenever you need and keep breathing normally."],
    modifications: "Reduce the range or pace and skip any movement that causes discomfort.",
    caution: "Use a stable chair and ask a healthcare professional if you have an injury or medical condition.",
    illustration: "seated",
    video: { provider: "YouTube", id: "EJgZygWBKaE", title: "Chair-based movement routine", sourceUrl: "https://www.youtube.com/watch?v=EJgZygWBKaE" }
  },
  {
    id: "sit-to-stand", title: "Supported sit-to-stand", category: "strength", duration: 5,
    level: "Beginner", equipment: "Stable chair", focus: ["strength", "general", "pcos", "pregnancy"],
    pregnancySuitable: true, postpartumSuitable: true, tags: ["Lower body", "Chair support"],
    summary: "Practise standing up and sitting down with control.",
    steps: ["Place a stable chair against a wall.", "Sit near the front, feet about hip-width apart.", "Lean slightly forward, stand up, then slowly sit back down."],
    modifications: "Use your hands on the chair or a nearby support if needed.",
    caution: "Use a stable chair and avoid holding your breath.",
    illustration: "sit-to-stand",
    video: { provider: "YouTube", id: "2rVOvOU_vmE", title: "Sit-to-stand exercise demonstration", sourceUrl: "https://www.youtube.com/watch?v=2rVOvOU_vmE" }
  },
  {
    id: "wall-push-up", title: "Wall push-up", category: "strength", duration: 5,
    level: "Beginner", equipment: "Wall", focus: ["strength", "general", "pcos"],
    pregnancySuitable: true, postpartumSuitable: true, tags: ["Upper body", "No equipment"],
    summary: "A gentle upper-body strength exercise using a wall.",
    steps: ["Face a wall and place hands at chest height.", "Step back until your body forms a straight line.", "Bend elbows to bring your chest closer, then push away."],
    modifications: "Stand closer to the wall to make it easier.",
    caution: "Keep wrists comfortable and move without pain.",
    illustration: "wall-push",
    video: { provider: "YouTube", id: "XRrjOLuv9II", title: "Wall push-up demonstration", sourceUrl: "https://www.youtube.com/watch?v=XRrjOLuv9II" }
  },
  {
    id: "glute-bridge", title: "Glute bridge", category: "strength", duration: 5,
    level: "Beginner", equipment: "Exercise mat", focus: ["strength", "general", "pcos"],
    pregnancySuitable: false, postpartumSuitable: false, tags: ["Glutes", "Core"],
    summary: "A floor-based glute exercise for general fitness.",
    steps: ["Lie on your back with knees bent and feet flat.", "Gently tighten your glutes and lift your hips.", "Pause briefly, then lower with control."],
    modifications: "Use a smaller range of motion.",
    caution: "Not included in pregnancy or early postpartum recommendations. Ask a clinician before returning to floor-based core work after birth.",
    illustration: "bridge",
    video: { provider: "YouTube", id: "R1OXPHRqehw", title: "Glute bridge demonstration", sourceUrl: "https://www.youtube.com/watch?v=R1OXPHRqehw" }
  },
  {
    id: "standing-side-stretch", title: "Standing side stretch", category: "yoga", duration: 4,
    level: "Beginner", equipment: "None", focus: ["yoga", "general", "pregnancy"],
    pregnancySuitable: true, postpartumSuitable: true, tags: ["Flexibility", "Gentle"],
    summary: "A gentle side-body stretch with steady breathing.",
    steps: ["Stand with feet comfortably apart.", "Raise one arm and gently lean to the opposite side.", "Return to centre and repeat on the other side."],
    modifications: "Keep one hand on a chair for balance.",
    caution: "Avoid forcing the stretch or holding your breath.",
    illustration: "stretch",
    video: { provider: "YouTube", id: "bD1xGa2YTrU", title: "Standing side stretch demonstration", sourceUrl: "https://www.youtube.com/watch?v=bD1xGa2YTrU" }
  },
  {
    id: "cat-cow", title: "Cat-cow mobility", category: "yoga", duration: 4,
    level: "Beginner", equipment: "Mat", focus: ["yoga", "general", "pregnancy"],
    pregnancySuitable: true, postpartumSuitable: true, tags: ["Mobility", "Gentle"],
    summary: "Slow spinal movement coordinated with comfortable breathing.",
    steps: ["Come onto hands and knees with hands under shoulders.", "Gently round your back as you breathe out.", "Return to a neutral spine and gently lift your chest as you breathe in."],
    modifications: "Place a folded towel under your knees.",
    caution: "Keep the movement small and comfortable; avoid if kneeling is painful.",
    illustration: "cat-cow",
    video: { provider: "YouTube", id: "0Arqk2cPS9s", title: "Cat-cow mobility demonstration", sourceUrl: "https://www.youtube.com/watch?v=0Arqk2cPS9s" }
  },
  {
    id: "bird-dog", title: "Bird-dog", category: "pilates", duration: 5,
    level: "Beginner", equipment: "Mat", focus: ["pilates", "strength", "general"],
    pregnancySuitable: false, postpartumSuitable: false, tags: ["Core stability", "Balance"],
    summary: "A controlled stability exercise performed on hands and knees.",
    steps: ["Start on hands and knees with a neutral back.", "Extend one arm and the opposite leg only as far as comfortable.", "Return slowly and switch sides."],
    modifications: "Move one limb at a time instead of lifting opposite limbs together.",
    caution: "Use professional guidance during pregnancy or early postpartum recovery.",
    illustration: "bird-dog",
    video: { provider: "YouTube", id: "LaLKNS7mxrk", title: "Bird-dog exercise for beginners", sourceUrl: "https://www.youtube.com/watch?v=LaLKNS7mxrk" }
  },
  {
    id: "pelvic-floor-awareness", title: "Pelvic floor: contract and relax", category: "pelvic-floor", duration: 3,
    level: "Beginner", equipment: "None", focus: ["pelvic-floor", "general", "pregnancy", "postpartum"],
    pregnancySuitable: true, postpartumSuitable: true, tags: ["Breathing", "No equipment"],
    summary: "Practise gently identifying, contracting and fully relaxing the pelvic floor.",
    steps: ["Sit or lie in a comfortable supported position.", "Gently imagine closing and lifting around the pelvic openings.", "Release fully and breathe normally before repeating."],
    modifications: "Focus on relaxation and breathing if a contraction feels uncomfortable.",
    caution: "Do not practise by repeatedly stopping urine flow. Pain, heaviness or difficulty relaxing needs assessment by a pelvic-health professional.",
    illustration: "breathing",
    video: { provider: "YouTube", id: "JPrqZRYwQQs", title: "Pelvic floor exercises: contract and relax", sourceUrl: "https://www.youtube.com/watch?v=JPrqZRYwQQs" },
    source: { name: "NHS exercise guidance", url: "https://www.nhs.uk/live-well/exercise/" }
  },
  {
    id: "prenatal-yoga", title: "Prenatal yoga flow", category: "pregnancy", duration: 15,
    level: "Beginner", equipment: "Mat and cushion", focus: ["pregnancy", "yoga"],
    pregnancySuitable: true, postpartumSuitable: false, tags: ["Prenatal", "Gentle"],
    summary: "A gentle prenatal yoga session with pregnancy-aware modifications.",
    steps: ["Check with your maternity clinician before starting.", "Use a comfortable range of motion and avoid overheating.", "Avoid positions that cause discomfort, dizziness or breathlessness."],
    modifications: "Use cushions and a chair for support; stop any pose that feels uncomfortable.",
    caution: "Only for pregnancies cleared for exercise. This video is general education, not a trimester-specific prescription.",
    illustration: "prenatal",
    video: { provider: "YouTube", id: "OT7te9Oncpk", title: "Prenatal yoga workout", sourceUrl: "https://www.youtube.com/watch?v=OT7te9Oncpk" },
    source: { name: "ACOG: Exercise during pregnancy", url: "https://www.acog.org/womens-health/faqs/exercise-during-pregnancy" }
  },
  {
    id: "pregnancy-walking", title: "Comfortable pregnancy walk", category: "pregnancy", duration: 10,
    level: "Beginner", equipment: "Comfortable shoes", focus: ["pregnancy", "cardio"],
    pregnancySuitable: true, postpartumSuitable: false, tags: ["Prenatal", "Low impact"],
    summary: "An easy-paced walk that can be adjusted to how you feel that day.",
    steps: ["Choose a cool, safe and even route.", "Start slowly and keep a conversational pace.", "Finish with a gentle cool-down."],
    modifications: "Use shorter 5-minute walks with rests if needed.",
    caution: "Ask your maternity clinician about activity if you have complications or have been advised to restrict exercise.",
    illustration: "walking",
    video: { provider: "YouTube", id: "KCe3ZS7pAC4", title: "Gentle indoor walking workout", sourceUrl: "https://www.youtube.com/watch?v=KCe3ZS7pAC4" },
    source: { name: "ACOG: Exercise during pregnancy", url: "https://www.acog.org/womens-health/faqs/exercise-during-pregnancy" }
  },
  {
    id: "postpartum-breathing", title: "Postpartum breathing reset", category: "postpartum", duration: 4,
    level: "Beginner", equipment: "Chair or cushion", focus: ["postpartum", "pelvic-floor"],
    pregnancySuitable: false, postpartumSuitable: true, tags: ["Recovery", "Gentle"],
    summary: "A gentle breathing practice to reconnect with relaxed breathing.",
    steps: ["Sit supported with feet resting comfortably.", "Breathe in gently and let the ribs expand.", "Breathe out slowly without forcefully tightening your abdomen."],
    modifications: "Keep the session short and comfortable.",
    caution: "Return to exercise gradually and follow your postnatal clinician's advice, especially after a caesarean birth or complications.",
    illustration: "breathing",
    video: { provider: "YouTube", id: "txAat9S2CmI", title: "Guided breathing exercise", sourceUrl: "https://www.youtube.com/watch?v=txAat9S2CmI" }
  }
];

module.exports = { categories, exercises };
