import mongoose from "mongoose";

const companySchema = new mongoose.Schema({
  name: String,
});

const problemSchema = new mongoose.Schema(
  {
    title: String,
    difficulty: {
      type: String,
      enum: ["Easy", "Medium", "Tough"],
    },
    youtubeLink: String,
    articleLink: String,
    practiceLink: String,
    avgTime: String,
    companyTags: [companySchema],
    order: Number,
  },
  {
    timestamps: true,
  },
);

const chapterSchema = new mongoose.Schema(
  {
    title: String,
    description: String,
    order: Number,
    problems: [problemSchema],
  },
  {
    timestamps: true,
  },
);

const Chapter = mongoose.model("Chapter", chapterSchema);

export default Chapter;
