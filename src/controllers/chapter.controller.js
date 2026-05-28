import Chapter from "../models/Chapter.js";

export const getAllChapters = async (req, res) => {
  try {
    const chapters = await Chapter.find().sort({
      order: 1,
    });

    res.status(200).json({
      success: true,
      data: chapters,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const createChapter = async (req, res) => {
  try {
    const chapter = await Chapter.create(req.body);

    res.status(201).json({
      success: true,
      data: chapter,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const updateChapter = async (req, res) => {
  try {
    const chapter = await Chapter.findByIdAndUpdate(
      req.params.chapterId,
      req.body,
      {
        new: true,
      },
    );

    res.status(200).json({
      success: true,
      data: chapter,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const deleteChapter = async (req, res) => {
  try {
    await Chapter.findByIdAndDelete(req.params.chapterId);

    res.status(200).json({
      success: true,
      message: "Deleted",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const addProblem = async (req, res) => {
  try {
    const chapter = await Chapter.findById(req.params.chapterId);

    chapter.problems.push(req.body);

    await chapter.save();

    res.status(201).json({
      success: true,
      data: chapter,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const updateProblem = async (req, res) => {
  try {
    const chapter = await Chapter.findById(req.params.chapterId);

    const problem = chapter.problems.id(req.params.problemId);

    Object.assign(problem, req.body);

    await chapter.save();

    res.status(200).json({
      success: true,
      data: chapter,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const deleteProblem = async (req, res) => {
  try {
    const chapter = await Chapter.findById(req.params.chapterId);

    chapter.problems.pull(req.params.problemId);

    await chapter.save();

    res.status(200).json({
      success: true,
      message: "Problem deleted",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
