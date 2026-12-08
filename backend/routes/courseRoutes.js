
const express = require("express");
const router = express.Router();

const {
    getCourses,
    addCourse,
    updateCourse,
    deleteCourse
} = require("../controllers/courseController");

const { protect, adminOnly } = require("../middleware/authMiddleware");

// Public route
router.get("/", getCourses);

// Admin-only routes
router.post("/", protect, adminOnly, addCourse);
router.put("/:id", protect, adminOnly, updateCourse);
router.delete("/:id", protect, adminOnly, deleteCourse);

module.exports = router;
