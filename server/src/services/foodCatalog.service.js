const FoodItem = require("../models/FoodItem");
const ApiError = require("../utils/ApiError");
const seedFoodCatalog = require("../seeds/foodCatalog.seed");

let seedPromise;
const ensureCatalog = async () => {
  if (!seedPromise) seedPromise = seedFoodCatalog().catch((error) => { seedPromise = null; throw error; });
  await seedPromise;
};

const searchFoods = async (query = "") => {
  await ensureCatalog();
  const term = String(query).trim().slice(0, 80);
  const filter = { isActive: true };
  if (term) filter.$or = [
    { name: { $regex: term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), $options: "i" } },
    { nameUr: { $regex: term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), $options: "i" } },
    { ingredients: { $in: [new RegExp(term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i")] } },
  ];
  return FoodItem.find(filter).sort({ name: 1 }).limit(term ? 50 : 200).lean();
};

const getFoodById = async (id) => {
  const food = await FoodItem.findOne({ _id: id, isActive: true }).lean();
  if (!food) throw new ApiError(404, null, "Food item not found.");
  return food;
};
module.exports = { ensureCatalog, searchFoods, getFoodById };
