const express = require("express");
const router = express.Router();
const { protect } = require("../middlewares/auth.middleware");
const controller = require("../controllers/exercise.controller");

router.use(protect);
router.get("/library", controller.getLibrary);
router.get("/sessions", controller.getSessions);
router.post("/sessions", controller.createSession);

module.exports = router;
