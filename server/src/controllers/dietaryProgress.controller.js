
const asyncHandler = require("../utils/asyncHandler");
const ApiResponse = require("../utils/ApiResponse");

const dietaryProgressService = require(
  "../services/dietaryProgress.service"
);

// Save or update weekly progress
exports.saveWeeklyProgress = asyncHandler(
  async (req, res) => {
    const progress =
      await dietaryProgressService.saveWeeklyProgress(
        req.user._id,
        req.body
      );

    return res.status(200).json(
      new ApiResponse(
        200,
        "Weekly dietary progress saved successfully.",
        { progress }
      )
    );
  }
);

// Get all weekly progress
exports.getWeeklyProgress = asyncHandler(
  async (req, res) => {
    const progress =
      await dietaryProgressService.getWeeklyProgress(
        req.user._id
      );

    return res.status(200).json(
      new ApiResponse(
        200,
        "Weekly dietary progress retrieved successfully.",
        { progress }
      )
    );
  }
);

// Get progress for one week
exports.getProgressByWeek = asyncHandler(
  async (req, res) => {
    const progress =
      await dietaryProgressService.getProgressByWeek(
        req.user._id,
        req.params.week
      );

    return res.status(200).json(
      new ApiResponse(
        200,
        "Weekly progress retrieved successfully.",
        { progress }
      )
    );
  }
);
