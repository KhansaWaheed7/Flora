// Approximate values per listed serving. Values are educational estimates, not laboratory analyses.
const foods = [
  ["Whole-wheat roti", "گندم کی روٹی", "grain", "1 medium roti", 40, [110, 3.5, 22, 1.2, 3.2, 1.1, 10, 18], ["wheat"], ["wheat"]],
  ["Plain cooked rice", "سادہ پکے چاول", "grain", "1 cup", 158, [205, 4.3, 44.5, 0.4, 0.6, 0.3, 16, 8], [], ["rice"]],
  ["Cooked masoor daal", "پکی مسور دال", "pulse", "1 cup", 198, [230, 17.9, 39.9, 0.8, 15.6, 6.6, 37, 358], [], ["lentil"]],
  ["Cooked chana", "ابلے چنے", "pulse", "1 cup", 164, [269, 14.5, 45, 4.2, 12.5, 4.7, 80, 282], [], ["chickpea"]],
  ["Boiled egg", "ابلا ہوا انڈا", "protein", "1 large", 50, [78, 6.3, 0.6, 5.3, 0, 0.9, 25, 22], ["egg"], ["egg"]],
  ["Plain yogurt", "سادہ دہی", "dairy", "1 cup", 245, [149, 8.5, 11.4, 8, 0, 0.1, 296, 27], ["milk"], ["milk"]],
  ["Milk", "دودھ", "dairy", "1 cup", 244, [122, 8.1, 12, 4.8, 0, 0.1, 305, 12], ["milk"], ["milk"]],
  ["Cooked spinach", "پکی پالک", "vegetable", "1/2 cup", 90, [21, 2.7, 3.4, 0.2, 2.2, 3.2, 123, 131], [], ["spinach"]],
  ["Guava", "امرود", "fruit", "1 medium", 100, [68, 2.6, 14.3, 1, 5.4, 0.3, 18, 49], [], ["guava"]],
  ["Banana", "کیلا", "fruit", "1 medium", 118, [105, 1.3, 27, 0.4, 3.1, 0.3, 6, 24], [], ["banana"]],
  ["Chicken curry", "چکن سالن", "meal", "1 cup", 240, [280, 26, 9, 15, 2, 1.5, 35, 22], [], ["chicken", "tomato", "onion", "oil"]],
  ["Chicken pulao", "چکن پلاؤ", "meal", "1 cup", 200, [330, 17, 43, 10, 1.5, 1.4, 28, 40], [], ["chicken", "rice", "oil"]],
  ["Vegetable khichri", "سبزی کھچڑی", "meal", "1 cup", 220, [230, 8, 40, 4, 5, 2, 35, 90], [], ["rice", "lentil", "vegetables"]],
  ["Aloo paratha", "آلو پراٹھا", "meal", "1 medium", 120, [290, 6, 42, 11, 4, 1.8, 35, 35], ["wheat"], ["wheat", "potato", "oil"]],
  ["Roasted chana", "بھنے چنے", "snack", "1/2 cup", 60, [180, 9, 30, 3, 7, 2.2, 45, 140], [], ["chickpea"]],
  ["Apple", "سیب", "fruit", "1 medium", 182, [95, 0.5, 25, 0.3, 4.4, 0.2, 11, 5], [], ["apple"]],
  ["Cooked chicken breast", "پکا چکن", "protein", "100 g", 100, [165, 31, 0, 3.6, 0, 1, 15, 4], [], ["chicken"]],
  ["Cooked kidney beans", "پکی لوبیا", "pulse", "1 cup", 177, [225, 15.3, 40.4, 0.9, 11.3, 5.2, 62, 230], [], ["kidney beans"]],

  // Expanded Pakistani and South Asian dishes; approximate values per standard serving.
  ["Omelette", "آملیٹ", "protein", "1 medium (2 eggs)", 120, [190, 13, 2, 14, 0, 1.8, 55, 45], ["egg"], ["egg", "oil"]],
  ["Boiled chickpeas chaat", "ابلے چنوں کی چاٹ", "snack", "1 bowl", 180, [260, 12, 42, 5, 10, 3.5, 65, 170], [], ["chickpea", "tomato", "onion"]],
  ["Dahi bhallay", "دہی بھلے", "snack", "1 serving", 180, [250, 10, 34, 9, 4, 1.5, 180, 35], ["milk"], ["lentil", "yogurt"]],
  ["Sooji porridge", "سوجی کا دلیہ", "grain", "1 bowl", 200, [220, 6, 38, 5, 2, 1.2, 90, 20], ["wheat", "milk"], ["semolina", "milk"]],
  ["Oats porridge", "اوٹس کا دلیہ", "grain", "1 bowl", 230, [190, 7, 32, 4, 5, 1.8, 160, 25], ["oats"], ["oats", "milk"]],
  ["Halwa puri", "حلوہ پوری", "meal", "1 small plate", 250, [430, 7, 66, 16, 3, 1.5, 55, 35], ["wheat"], ["wheat", "semolina", "sugar", "oil"]],
  ["Anda paratha", "انڈا پراٹھا", "meal", "1 medium", 180, [390, 14, 38, 20, 3, 2.1, 65, 55], ["wheat", "egg"], ["wheat", "egg", "oil"]],
  ["Chana masala", "چنا مصالحہ", "pulse", "1 cup", 200, [270, 14, 43, 6, 11, 4.2, 65, 180], [], ["chickpea", "tomato", "onion"]],
  ["Anda cholay", "انڈہ چولے", "meal", "1 cup", 220, [310, 17, 36, 11, 8, 3.1, 75, 95], ["egg"], ["egg", "chickpea", "tomato"]],
  ["Aloo anda bhujia", "آلو انڈہ بھجیا", "meal", "1 cup", 200, [260, 11, 27, 12, 3, 1.6, 50, 45], ["egg"], ["egg", "potato", "onion", "oil"]],
  ["Paratha with omelette", "آملیٹ پراٹھا", "meal", "1 paratha + 1 omelette", 220, [480, 19, 42, 26, 3, 2.4, 80, 70], ["wheat", "egg"], ["wheat", "egg", "oil"]],
  // Pakistani breakfast alternatives are represented by the existing Aloo paratha and Anda paratha entries.
  ["Aloo paratha with yogurt", "آلو پراٹھا دہی کے ساتھ", "meal", "1 paratha + 1/2 cup yogurt", 230, [390, 12, 53, 15, 5, 2.2, 180, 45], ["wheat", "milk"], ["wheat", "potato", "yogurt", "oil"]],
  ["Chicken qeema", "چکن قیمہ", "meal", "1 cup", 180, [290, 28, 8, 16, 2, 2.1, 35, 18], [], ["chicken", "tomato", "onion", "oil"]],
  ["Beef qeema", "بیف قیمہ", "meal", "1 cup", 180, [340, 25, 8, 23, 2, 3.2, 25, 12], [], ["beef", "tomato", "onion", "oil"]],
  ["Chicken biryani", "چکن بریانی", "meal", "1 cup", 220, [390, 19, 52, 12, 2, 1.8, 35, 45], [], ["chicken", "rice", "yogurt", "oil"]],
  ["Vegetable pulao", "سبزی پلاؤ", "meal", "1 cup", 200, [290, 6, 49, 8, 4, 1.5, 35, 55], [], ["rice", "vegetables", "oil"]],
  ["Daal chawal", "دال چاول", "meal", "1 plate", 300, [410, 17, 72, 7, 10, 3.8, 55, 210], [], ["rice", "lentil", "oil"]],
  ["Rajma chawal", "راجما چاول", "meal", "1 plate", 300, [430, 16, 75, 7, 11, 4.1, 65, 190], [], ["kidney beans", "rice"]],
  ["Chana daal", "چنا دال", "pulse", "1 cup", 200, [240, 13, 38, 5, 10, 2.8, 45, 160], [], ["chana dal"]],
  ["Moong daal", "مونگ دال", "pulse", "1 cup", 200, [210, 14, 36, 2, 8, 2.5, 35, 150], [], ["mung lentil"]],
  ["Urad daal", "ماش کی دال", "pulse", "1 cup", 200, [230, 15, 38, 3, 9, 3.1, 50, 170], [], ["urad lentil"]],
  ["Mixed daal", "مکس دال", "pulse", "1 cup", 200, [225, 15, 37, 4, 9, 3, 45, 165], [], ["lentils"]],
  ["Lobia curry", "لوبیا سالن", "pulse", "1 cup", 200, [260, 14, 42, 5, 10, 3.6, 60, 190], [], ["black eyed peas"]],
  ["Grilled chicken", "گرلڈ چکن", "protein", "100 g", 100, [190, 30, 0, 7, 0, 1.2, 15, 5], [], ["chicken"]],
  ["Fish curry", "مچھلی کا سالن", "meal", "1 cup", 200, [260, 24, 8, 14, 1, 1.1, 45, 15], ["fish"], ["fish", "tomato", "oil"]],
  ["Grilled fish", "گرلڈ مچھلی", "protein", "100 g", 100, [170, 25, 0, 7, 0, 0.8, 20, 8], ["fish"], ["fish"]],
  ["Beef curry", "بیف سالن", "meal", "1 cup", 220, [330, 25, 10, 21, 2, 3.3, 25, 15], [], ["beef", "tomato", "oil"]],
  ["Chicken tikka", "چکن تکہ", "protein", "2 pieces", 150, [230, 32, 3, 10, 0, 1.3, 25, 8], ["milk"], ["chicken", "yogurt"]],
  ["Aloo qeema", "آلو قیمہ", "meal", "1 cup", 220, [310, 21, 18, 16, 3, 2.4, 35, 25], [], ["potato", "minced meat", "tomato", "onion", "oil"]],
  ["Aloo gobi", "آلو گوبھی", "vegetable", "1 cup", 180, [170, 4, 25, 7, 5, 1.2, 45, 55], [], ["potato", "cauliflower"]],
  ["Bhindi masala", "بھنڈی مصالحہ", "vegetable", "1 cup", 160, [150, 4, 18, 8, 5, 1.2, 90, 60], [], ["okra", "tomato"]],
  ["Mixed vegetable curry", "مکس سبزی", "vegetable", "1 cup", 180, [160, 5, 24, 6, 6, 1.8, 70, 80], [], ["mixed vegetables"]],
  ["Karela", "کریلا", "vegetable", "1 cup", 150, [110, 3, 14, 5, 4, 1.1, 35, 45], [], ["bitter gourd"]],
  ["Cucumber salad", "کھیرا سلاد", "vegetable", "1 bowl", 120, [25, 1, 5, 0, 1, 0.3, 20, 10], [], ["cucumber"]],
  ["Carrot", "گاجر", "vegetable", "1 medium", 60, [25, 0.6, 6, 0.1, 1.7, 0.2, 20, 11], [], ["carrot"]],
  ["Orange", "مالٹا", "fruit", "1 medium", 130, [62, 1.2, 15.4, 0.2, 3.1, 0.1, 52, 40], [], ["orange"]],
  ["Mango", "آم", "fruit", "1 cup pieces", 165, [99, 1.4, 25, 0.6, 2.6, 0.3, 18, 71], [], ["mango"]],
  ["Papaya", "پپیتا", "fruit", "1 cup", 145, [62, 0.7, 16, 0.4, 2.5, 0.3, 31, 53], [], ["papaya"]],
  ["Pomegranate", "انار", "fruit", "1/2 cup", 87, [72, 1.5, 16, 1, 3.5, 0.3, 8, 33], [], ["pomegranate"]],
  ["Dates", "کھجور", "fruit", "2 dates", 48, [133, 1.1, 36, 0.1, 3.2, 0.4, 15, 7], [], ["dates"]],
  ["Strawberries", "اسٹرابیری", "fruit", "1 cup", 150, [48, 1, 11.5, 0.5, 3, 0.6, 24, 36], [], ["strawberry"]],
  ["Lassi (plain salted)", "نمکین لسی", "dairy", "1 glass", 250, [120, 7, 10, 5, 0, 0.1, 250, 15], ["milk"], ["yogurt", "water"]],
  ["Kheer", "کھیر", "snack", "1/2 cup", 125, [180, 5, 29, 5, 0.3, 0.3, 140, 12], ["milk"], ["milk", "rice", "sugar"]],
  ["Samosa", "سموسہ", "snack", "1 medium", 80, [230, 5, 27, 12, 3, 1.2, 25, 20], ["wheat"], ["wheat", "potato", "oil"]],
  ["Pakora", "پکوڑے", "snack", "1 small bowl", 100, [280, 7, 32, 14, 5, 2, 35, 85], [], ["gram flour", "vegetables", "oil"]],
  ["Peanuts", "مونگ پھلی", "snack", "30 g", 30, [170, 7, 6, 14, 2.5, 0.7, 25, 60], ["peanut"], ["peanut"]],
  ["Almonds", "بادام", "snack", "10 almonds", 12, [70, 2.5, 2.5, 6, 1.5, 0.5, 32, 5], ["tree_nut"], ["almond"]],
  ["Walnuts", "اخروٹ", "snack", "2 whole walnuts", 14, [92, 2.1, 2, 9.2, 1, 0.4, 14, 14], ["tree_nut"], ["walnut"]],
  ["Dates and milk", "کھجور اور دودھ", "snack", "1 glass + 2 dates", 290, [255, 9, 48, 5, 3.2, 0.5, 320, 20], ["milk"], ["dates", "milk"]],
  ["Whole wheat bread", "ہول ویٹ بریڈ", "grain", "2 slices", 56, [140, 6, 24, 2, 4, 1.5, 45, 35], ["wheat"], ["wheat"]],
  ["Corn roti", "مکئی کی روٹی", "grain", "1 medium", 60, [150, 4, 31, 2, 3, 0.8, 5, 10], [], ["corn flour"]],
  ["Chapati", "چپاتی", "grain", "1 medium", 35, [100, 3, 20, 1, 3, 1, 8, 15], ["wheat"], ["wheat"]],
  ["Plain paratha", "سادہ پراٹھا", "grain", "1 medium", 90, [300, 6, 36, 15, 3, 1.5, 20, 25], ["wheat"], ["wheat", "oil"]],
  ["Paneer", "پنیر", "dairy", "100 g", 100, [265, 18, 3.5, 20, 0, 0.2, 200, 10], ["milk"], ["milk"]],
  ["Buttermilk", "چھاچھ", "dairy", "1 glass", 250, [75, 4, 8, 2, 0, 0.1, 150, 10], ["milk"], ["yogurt", "water"]],
];

module.exports = async function seedFoodCatalog() {
  const FoodItem = require("../models/FoodItem");
  // Retire foods intentionally replaced with familiar Pakistani meal options.
  // Keep historical food-log references intact while hiding these from new searches.
  await FoodItem.updateMany(
    { name: { $in: ["Besan chilla", "Moong daal chilla", "Palak paneer"] } },
    { $set: { isActive: false } }
  );
  // Local images are served from the client public directory; no runtime image-host requests.
  const imageFiles = {
    "Whole-wheat roti": "flatbread", "Chapati": "flatbread", "Corn roti": "flatbread",
    "Plain paratha": "flatbread", "Aloo paratha": "aloo-paratha", "Aloo paratha with yogurt": "aloo-paratha",
    "Halwa puri": "flatbread", "Anda paratha": "aloo-paratha", "Paratha with omelette": "aloo-paratha",
    "Plain cooked rice": "rice", "Chicken pulao": "chicken-pulao", "Vegetable pulao": "chicken-pulao",
    "Chicken biryani": "chicken-pulao", "Daal chawal": "lentil", "Rajma chawal": "chickpea",
    "Cooked masoor daal": "lentil", "Chana daal": "lentil", "Moong daal": "lentil",
    "Urad daal": "lentil", "Mixed daal": "lentil", "Cooked chana": "chickpea",
    "Chana masala": "chickpea", "Anda cholay": "chickpea", "Lobia curry": "chickpea",
    "Boiled chickpeas chaat": "chana-chaat", "Dahi bhallay": "chana-chaat",
    "Boiled egg": "egg", "Omelette": "egg", "Aloo anda bhujia": "egg",
    "Plain yogurt": "dairy", "Milk": "dairy", "Lassi (plain salted)": "dairy",
    "Buttermilk": "dairy", "Paneer": "dairy", "Aloo qeema": "qeema",
    "Chicken curry": "chicken-curry", "Chicken qeema": "qeema", "Beef qeema": "qeema",
    "Beef curry": "qeema", "Chicken tikka": "chicken-curry", "Grilled chicken": "chicken-curry",
    "Cooked chicken breast": "chicken-curry", "Fish curry": "fish-curry", "Grilled fish": "fish-curry",
    "Vegetable khichri": "khichri", "Sooji porridge": "sooji-porridge", "Oats porridge": "oats-porridge",
    "Bhindi masala": "bhindi-masala", "Lobia curry": "lobia-curry",
    "Guava": "guava", "Banana": "banana", "Apple": "apple", "Orange": "orange", "Mango": "mango",
    "Papaya": "papaya", "Pomegranate": "fruit", "Dates": "dates", "Strawberries": "strawberries",
    "Samosa": "snacks", "Pakora": "snacks", "Kheer": "kheer", "Peanuts": "peanuts",
    "Almonds": "almonds", "Walnuts": "walnuts", "Dates and milk": "dairy", "Roasted chana": "chickpea",
    "Aloo paratha": "aloo-paratha", "Aloo paratha with yogurt": "aloo-paratha", "Anda paratha": "aloo-paratha",
  };
  const categoryImageFiles = {
    grain: "flatbread", pulse: "lentil", protein: "chicken-curry", dairy: "dairy",
    vegetable: null, fruit: "fruit", meal: "chicken-curry", snack: "snacks",
  };
  const imageUrlFor = (name, category) => {
    const image = imageFiles[name] || categoryImageFiles[category];
    return image ? `/food-images/${image}.webp` : "/food-placeholder.svg";
  };
  const imageSourceFor = () => "";

  for (const [name, nameUr, category, servingLabel, servingGrams, values, allergens, ingredients] of foods) {
    const [calories, protein, carbohydrates, fat, fibre, iron, calcium, folate] = values;
    await FoodItem.updateOne(
      { name },
      {
        $set: { imageUrl: imageUrlFor(name, category), imageSourceUrl: imageSourceFor(name, category) },
        $setOnInsert: { name, nameUr, category, servingLabel, servingGrams, allergens, ingredients, nutrition: { calories, protein, carbohydrates, fat, fibre, iron, calcium, folate }, source: "Curated approximate values per serving; based on generic food composition references and typical recipes." },
      },
      { upsert: true }
    );
  }
  return foods.length;
};
