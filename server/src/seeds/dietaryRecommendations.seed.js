require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("../config/database");
const DietaryRecommendation = require("../models/DietaryRecommendation");
const dietaryRecommendations = require("../data/dietaryRecommendations");

const seedDietaryRecommendations = async () => {
  try {
    await connectDB();

    // Migrate old trimester-only records without deleting their content.
    // The approval fields are obsolete: recommendations are maintained as
    // predefined application content, not approved by admins or doctors.
    const migration = await DietaryRecommendation.updateMany(
      { category: { $exists: false }, trimester: { $in: [1, 2, 3] } },
      {
        $set: { category: "pregnancy", lifeStage: "pregnancy" },
        $unset: { medicalReviewStatus: "", isPublished: "" },
      }
    );

    const operations = dietaryRecommendations.map((recommendation) => {
      const filter = {
        category: recommendation.category,
        title: recommendation.title,
      };
      if (recommendation.category === "pregnancy") {
        filter.trimester = recommendation.trimester;
      } else {
        filter.trimester = { $exists: false };
      }

      return {
        updateOne: {
          filter,
          update: { $set: recommendation },
          upsert: true,
        },
      };
    });

    const result = await DietaryRecommendation.bulkWrite(operations);

    console.log("Dietary recommendations seeded successfully.");
    console.log(`Legacy pregnancy records migrated: ${migration.modifiedCount}`);
    console.log(`Inserted: ${result.upsertedCount}`);
    console.log(`Updated: ${result.modifiedCount}`);
  } catch (error) {
    console.error("Dietary recommendation seeding failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

seedDietaryRecommendations();
