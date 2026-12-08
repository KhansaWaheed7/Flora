const express = require("express");
const router = express.Router();
const { protect } = require("../middlewares/auth.middleware");
const authorize = require("../middlewares/authorize.middleware");
const ROLES = require("../constants/roles");
const upload = require("../middlewares/upload.middleware");
const controller = require("../controllers/education.controller");

// All Education content is available to signed-in Flora users.
router.use(protect);
router.get("/categories", controller.getCategories);
router.get("/articles", controller.getArticles);
router.get("/articles/:identifier", controller.getArticle);

// Article management is restricted to administrators.
router.get("/admin/articles", authorize(ROLES.ADMIN), controller.getAdminArticles);
router.post("/admin/articles", authorize(ROLES.ADMIN), upload.single("coverImage"), controller.createArticle);
router.patch("/admin/articles/:id", authorize(ROLES.ADMIN), upload.single("coverImage"), controller.updateArticle);
router.delete("/admin/articles/:id", authorize(ROLES.ADMIN), controller.deleteArticle);

module.exports = router;

// Additional learning formats (quizzes intentionally excluded).
router.get("/resources", controller.getResources);
router.get("/admin/resources", authorize(ROLES.ADMIN), controller.getAdminResources);
router.post("/admin/resources", authorize(ROLES.ADMIN), upload.single("coverImage"), controller.createResource);
router.patch("/admin/resources/:id", authorize(ROLES.ADMIN), upload.single("coverImage"), controller.updateResource);
router.delete("/admin/resources/:id", authorize(ROLES.ADMIN), controller.deleteResource);
