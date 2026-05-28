import Progress from "../models/Progress.js";

export const getProgress = async (req, res) => {
  try {
    let progress = await Progress.findOne({
      user: req.user.userId,
    });

    if (!progress) {
      progress = await Progress.create({
        user: req.user.userId,
        completedProblems: [],
      });
    }

    res.status(200).json({
      success: true,
      data: progress,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const toggleProblem = async (req, res) => {
  try {
    const { chapterId, problemId } = req.body;

    let progress = await Progress.findOne({
      user: req.user.userId,
    });

    if (!progress) {
      progress = await Progress.create({
        user: req.user.userId,
        completedProblems: [],
      });
    }

    const exists = progress.completedProblems.find(
      (item) => item.problemId.toString() === problemId,
    );

    if (exists) {
      progress.completedProblems = progress.completedProblems.filter(
        (item) => item.problemId.toString() !== problemId,
      );
    } else {
      progress.completedProblems.push({
        chapterId,
        problemId,
      });
    }

    await progress.save();

    res.status(200).json({
      success: true,
      data: progress,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
