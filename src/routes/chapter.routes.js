import express from "express";
import authMiddleware from "../middleware/auth.middleware.js";
import adminMiddleware from "../middleware/admin.middleware.js";
import {
  getAllChapters,
  createChapter,
  updateChapter,
  deleteChapter,
  addProblem,
  updateProblem,
  deleteProblem,
} from "../controllers/chapter.controller.js";

const router = express.Router();

router.get("/", getAllChapters);
router.post("/", authMiddleware, adminMiddleware, createChapter);
router.put("/:chapterId", authMiddleware, adminMiddleware, updateChapter);
router.delete("/:chapterId", authMiddleware, adminMiddleware, deleteChapter);

router.post(
  "/:chapterId/problems",
  authMiddleware,
  adminMiddleware,
  addProblem,
);

router.put(
  "/:chapterId/problems/:problemId",
  authMiddleware,
  adminMiddleware,
  updateProblem,
);

router.delete(
  "/:chapterId/problems/:problemId",
  authMiddleware,
  adminMiddleware,
  deleteProblem,
);

export default router;
