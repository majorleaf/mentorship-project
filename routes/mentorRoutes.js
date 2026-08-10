import express from "express";
import {
    getUserStats,
    getRecommendedMentors,
    getUpcomingSessions,
} from "../controller/mentorController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/users/:id/stats", authMiddleware, getUserStats);
router.get("/mentors/recommended", authMiddleware, getRecommendedMentors);
router.get("/sessions/upcoming", authMiddleware, getUpcomingSessions);
export default router;