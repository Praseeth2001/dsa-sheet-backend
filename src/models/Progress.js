import mongoose from "mongoose";

const progressSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    completedProblems: [
      {
        chapterId: mongoose.Schema.Types.ObjectId,
        problemId: mongoose.Schema.Types.ObjectId,
      },
    ],
  },
  {
    timestamps: true,
  },
);

const Progress = mongoose.model("Progress", progressSchema);

export default Progress;
