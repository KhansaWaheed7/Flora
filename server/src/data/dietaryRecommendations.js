// Educational dietary content for Flora.
// Keep advice general, culturally relevant and non-prescriptive. Individual needs vary.
const DISCLAIMER =
  "General educational information only. This is not a diagnosis or an individualized diet plan. If you have a medical condition, take medication, are pregnant or breastfeeding, or have a history of disordered eating, seek individualized advice from a qualified healthcare professional.";

const dietaryRecommendations = [
  {
    category: "general",
    title: "Everyday Nutrition for Women",
    overview: "Build a balanced eating pattern using familiar, affordable foods. Aim for variety across the week rather than trying to make every meal perfect.",
    lifeStage: "all",
    conditionTags: ["general-wellness", "balanced-diet"],
    nutrients: [
      { name: "Iron", purpose: "Helps the body make haemoglobin and carry oxygen.", foodSources: ["Daal", "Chana", "Beans", "Meat", "Spinach"], notes: "Pair plant sources with vitamin-C foods such as guava, citrus or tomatoes. Tea can reduce iron absorption when taken with meals." },
      { name: "Calcium", purpose: "Supports bones and teeth.", foodSources: ["Milk", "Yogurt", "Calcium-set foods", "Small fish eaten with bones"] },
      { name: "Protein", purpose: "Supports muscles and tissue repair.", foodSources: ["Eggs", "Daal", "Chana", "Beans", "Chicken", "Fish", "Milk and yogurt"] },
      { name: "Fibre", purpose: "Supports digestion and bowel health.", foodSources: ["Whole-wheat roti", "Oats", "Fruit", "Vegetables", "Daal", "Beans"] }
    ],
    foodsToInclude: ["Seasonal fruit such as guava, kinnow, oranges, apples or bananas.", "A variety of cooked vegetables and leafy greens.", "Daal, chana, beans, eggs, fish or chicken as protein options.", "Whole-wheat roti, oats or other whole grains.", "Milk or plain yogurt if tolerated."],
    foodsToLimit: ["Frequent sugary drinks and highly sweetened packaged beverages.", "Frequent deep-fried snacks and heavily processed foods."],
    meals: [
      { mealType: "breakfast", suggestions: ["Boiled egg with whole-wheat roti and fruit.", "Daliya or oats with milk and a small portion of nuts."] },
      { mealType: "morning_snack", suggestions: ["Seasonal fruit.", "Plain yogurt or a small handful of unsalted nuts."] },
      { mealType: "lunch", suggestions: ["Daal with roti, cooked vegetables and raita.", "Chicken or chana with roti and vegetables."] },
      { mealType: "evening_snack", suggestions: ["Roasted chana.", "Fruit with plain yogurt."] },
      { mealType: "dinner", suggestions: ["Vegetable khichri with yogurt.", "Fish, chicken or beans with rice/roti and vegetables."] }
    ],
    hydrationTips: ["Keep safe drinking water available and drink regularly.", "Choose water most often; needs vary with weather, activity and health."],
    practicalTips: ["Try to include a protein source and fruit or vegetables in main meals.", "Plan meals around seasonal produce and affordable local ingredients.", "Do not skip meals to compensate for eating more at another time."],
    specialConsiderations: ["Persistent fatigue, heavy periods, unexplained weight change or suspected nutrient deficiency should be discussed with a healthcare professional."],
    disclaimer: DISCLAIMER,
    sourceNotes: ["WHO: Healthy diet guidance.", "Pakistan dietary guidance should be adapted to local foods and individual needs."]
  },
  {
    category: "pcos",
    title: "Balanced Eating with PCOS",
    overview: "There is no single PCOS diet that works for everyone. A sustainable pattern with fibre-rich carbohydrates, protein, unsaturated fats and regular meals may support overall metabolic health.",
    lifeStage: "reproductive",
    conditionTags: ["pcos", "insulin-resistance-awareness"],
    nutrients: [
      { name: "Fibre", purpose: "Can help support fullness, digestion and a steadier post-meal glucose response.", foodSources: ["Daal", "Chana", "Beans", "Vegetables", "Whole grains", "Fruit"] },
      { name: "Protein", purpose: "Supports fullness and muscle maintenance.", foodSources: ["Eggs", "Yogurt", "Daal", "Chicken", "Fish", "Beans"] },
      { name: "Unsaturated fats", purpose: "Can be part of a heart-supportive eating pattern.", foodSources: ["Nuts", "Seeds", "Olive or canola oil", "Fish"] }
    ],
    foodsToInclude: ["Daal, chana, beans and other pulses.", "Whole-wheat roti, oats and less-refined grains in portions that suit your needs.", "Eggs, fish, chicken, plain yogurt or plant proteins.", "Non-starchy vegetables and whole fruits.", "Nuts and seeds in moderate portions."],
    foodsToLimit: ["Sugary drinks, sweetened juices and frequent sweets.", "Large portions of refined carbohydrates when eaten without protein or fibre.", "Highly processed snacks as everyday staples."],
    meals: [
      { mealType: "breakfast", suggestions: ["Egg with whole-wheat roti and cucumber/tomato.", "Plain yogurt with oats, fruit and seeds."] },
      { mealType: "morning_snack", suggestions: ["Guava or apple with a few nuts.", "Roasted chana."] },
      { mealType: "lunch", suggestions: ["Daal, salad and roti.", "Grilled chicken with vegetables and a moderate serving of rice."] },
      { mealType: "evening_snack", suggestions: ["Plain yogurt.", "Boiled egg or roasted chana."] },
      { mealType: "dinner", suggestions: ["Chana/bean curry with roti and vegetables.", "Fish or chicken with vegetables and roti."] }
    ],
    hydrationTips: ["Choose water regularly instead of sugary drinks.", "Unsweetened tea can fit into a balanced routine; keep caffeine moderate."],
    practicalTips: ["Pair carbohydrate foods with protein, fibre or healthy fats.", "Choose changes you can maintain; extreme restriction is not necessary.", "Regular movement, sleep and stress support matter alongside food."],
    specialConsiderations: ["PCOS varies widely. These suggestions do not treat PCOS or replace care from a clinician.", "Do not start supplements or restrictive diets for PCOS without discussing suitability with a qualified professional."],
    disclaimer: DISCLAIMER,
    sourceNotes: ["International evidence-based PCOS guidance emphasizes individualized lifestyle support; no single diet composition is recommended for all."]
  },
  ...[1, 2, 3].map((trimester) => ({
    category: "pregnancy",
    trimester,
    title: ["", "First Trimester — Building Healthy Foundations", "Second Trimester — Supporting Growth", "Third Trimester — Preparing for the Final Stage"][trimester],
    overview: [
      "",
      "Focus on a varied diet and food safety. If nausea affects appetite, small frequent meals and fluids in small sips may be easier.",
      "Continue a varied diet with protein, whole grains, fruits, vegetables and safe calcium-rich foods. Individual energy and nutrient needs vary.",
      "Continue balanced meals and adapt meal size for comfort. Smaller meals may help with fullness or heartburn."
    ][trimester],
    lifeStage: "pregnancy",
    conditionTags: ["pregnancy", `trimester-${trimester}`],
    nutrients: [
      { name: "Folate", purpose: "Important for early fetal development.", foodSources: ["Leafy greens", "Lentils", "Beans", "Citrus fruits"], notes: "Food does not replace recommended folic acid supplementation. Follow antenatal advice." },
      { name: "Iron", purpose: "Supports increased blood production.", foodSources: ["Meat", "Daal", "Chana", "Beans", "Leafy greens"], notes: "Antenatal testing and supplementation should be guided by a healthcare professional." },
      { name: "Calcium", purpose: "Supports bones and teeth.", foodSources: ["Pasteurized milk", "Pasteurized yogurt", "Calcium-fortified foods"] },
      { name: "Protein", purpose: "Supports maternal and fetal tissue growth.", foodSources: ["Eggs", "Chicken", "Daal", "Beans", "Pasteurized dairy"] }
    ],
    foodsToInclude: ["Well-cooked eggs, meat, fish and pulses.", "Washed fruit and vegetables.", "Pasteurized milk, yogurt and dairy products.", "Whole grains and clean drinking water."],
    foodsToAvoid: ["Alcohol.", "Raw or undercooked meat, fish and eggs.", "Unpasteurized milk and dairy products."],
    meals: [
      { mealType: "breakfast", suggestions: ["Daliya with pasteurized milk.", "Well-cooked egg with whole-wheat roti."] },
      { mealType: "morning_snack", suggestions: ["Seasonal fruit.", "A small portion of unsalted nuts."] },
      { mealType: "lunch", suggestions: ["Daal with roti and cooked vegetables.", "Thoroughly cooked chicken with rice and vegetables."] },
      { mealType: "evening_snack", suggestions: ["Plain pasteurized yogurt.", "Roasted chana."] },
      { mealType: "dinner", suggestions: ["Vegetable khichri with yogurt.", "Well-cooked chicken or beans with roti and vegetables."] }
    ],
    hydrationTips: ["Drink safe water regularly.", "If nausea makes drinking difficult, try frequent small sips."],
    practicalTips: ["Wash produce carefully and keep raw and cooked foods separate.", "Discuss supplements, nausea, weight gain and food safety at antenatal visits."],
    specialConsiderations: ["Pregnancy nutrition needs vary with health, age and pregnancy circumstances.", "Seek prompt medical advice if you cannot keep food or fluids down."],
    disclaimer: DISCLAIMER,
    sourceNotes: ["WHO maternal nutrition guidance.", "Follow local antenatal advice and food-safety guidance."]
  })),
  {
    category: "postpartum",
    title: "Postpartum Recovery and Breastfeeding Nutrition",
    overview: "Recovery takes time. Regular balanced meals, fluids and practical support can help meet nutritional needs after birth. Needs differ for breastfeeding and non-breastfeeding parents.",
    lifeStage: "postpartum",
    conditionTags: ["postpartum", "breastfeeding"],
    nutrients: [
      { name: "Protein", purpose: "Supports tissue repair and recovery.", foodSources: ["Eggs", "Daal", "Chicken", "Fish", "Beans", "Yogurt"] },
      { name: "Iron", purpose: "Helps restore iron stores when they are low.", foodSources: ["Meat", "Daal", "Chana", "Beans", "Leafy greens"], notes: "Discuss blood loss, symptoms and iron supplementation with your clinician." },
      { name: "Calcium", purpose: "Supports bone health.", foodSources: ["Milk", "Yogurt", "Calcium-fortified foods"] }
    ],
    foodsToInclude: ["Regular meals with protein, vegetables and whole grains.", "Iron-containing foods such as daal, chana, beans or meat.", "Pasteurized dairy or suitable alternatives.", "A variety of seasonal fruits and vegetables."],
    foodsToLimit: ["Frequent sugary drinks and highly processed snacks if they displace nourishing meals."],
    meals: [
      { mealType: "breakfast", suggestions: ["Egg with roti and fruit.", "Daliya with milk and nuts."] },
      { mealType: "morning_snack", suggestions: ["Fruit and yogurt.", "Roasted chana."] },
      { mealType: "lunch", suggestions: ["Daal with roti and vegetables.", "Chicken curry with rice and cooked vegetables."] },
      { mealType: "evening_snack", suggestions: ["Milk or yogurt.", "Fruit with nuts."] },
      { mealType: "dinner", suggestions: ["Khichri with yogurt.", "Beans or chicken with roti and vegetables."] }
    ],
    hydrationTips: ["Keep water nearby, especially while feeding the baby.", "Drink according to thirst; do not force excessive fluids."],
    practicalTips: ["Prepare simple meals in batches when possible.", "Accept help with shopping and meal preparation.", "Avoid crash diets during recovery."],
    specialConsiderations: ["Breastfeeding, anaemia, diabetes, thyroid conditions and postpartum complications may change individual needs.", "Discuss persistent weakness, dizziness or concerns about milk supply with a healthcare professional."],
    disclaimer: DISCLAIMER,
    sourceNotes: ["WHO postnatal care guidance; individualized advice is important."]
  },
  {
    category: "menstrual_health",
    title: "Nutrition During Your Menstrual Cycle",
    overview: "Nutritional needs do not require a strict cycle-based diet. A balanced pattern and attention to iron-rich foods can be useful, particularly for people with heavy menstrual bleeding.",
    lifeStage: "reproductive",
    conditionTags: ["menstrual-health", "menstruation"],
    nutrients: [
      { name: "Iron", purpose: "Supports healthy red blood cells; important when menstrual blood loss is heavy.", foodSources: ["Daal", "Chana", "Beans", "Meat", "Leafy greens"], notes: "Pair plant sources with vitamin-C foods. Ask about testing if you have heavy periods or persistent fatigue." },
      { name: "Magnesium", purpose: "Involved in normal muscle and nerve function.", foodSources: ["Nuts", "Seeds", "Whole grains", "Leafy greens"] },
      { name: "Fibre", purpose: "Supports digestion and bowel regularity.", foodSources: ["Fruit", "Vegetables", "Daal", "Beans", "Whole grains"] }
    ],
    foodsToInclude: ["Iron-containing foods such as daal, chana, beans and meat.", "Vitamin-C foods such as guava, citrus and tomatoes.", "Vegetables, fruit, whole grains and protein foods.", "Water and regular balanced meals."],
    foodsToLimit: ["Excess caffeine if it worsens sleep, anxiety or discomfort for you.", "Very salty packaged foods if they worsen bloating for you."],
    meals: [
      { mealType: "breakfast", suggestions: ["Egg with whole-wheat roti and fruit.", "Oats or daliya with milk."] },
      { mealType: "morning_snack", suggestions: ["Guava or orange.", "A small handful of nuts."] },
      { mealType: "lunch", suggestions: ["Daal with roti and tomato/cucumber salad.", "Chana with vegetables and roti."] },
      { mealType: "evening_snack", suggestions: ["Plain yogurt.", "Roasted chana or fruit."] },
      { mealType: "dinner", suggestions: ["Vegetable khichri.", "Chicken, beans or fish with vegetables and rice/roti."] }
    ],
    hydrationTips: ["Drink water regularly.", "Warm drinks may feel soothing, but they are not a treatment for menstrual disorders."],
    practicalTips: ["Notice whether particular foods or drinks affect your symptoms; experiences differ.", "Keep regular meals if cramps or fatigue affect your appetite."],
    specialConsiderations: ["Very heavy bleeding, severe pain, fainting or symptoms that disrupt daily life deserve medical assessment.", "Food cannot diagnose or treat the cause of irregular or painful periods."],
    disclaimer: DISCLAIMER,
    sourceNotes: ["General healthy-diet and iron nutrition guidance."]
  }
];

module.exports = dietaryRecommendations;
