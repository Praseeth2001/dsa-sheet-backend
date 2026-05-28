import dotenv from "dotenv";
dotenv.config();

import fs from "fs";
import mongoose from "mongoose";
import connectDB from "../config/db.js";
import Chapter from "../models/Chapter.js";

connectDB();

const seedData = async () => {
  try {
    const rawData = fs.readFileSync("./src/seed/datasheet.json", "utf-8");
    const parsedData = JSON.parse(rawData);
    const formattedData = parsedData?.topics?.map((topic) => ({
      title: topic.topicName,
      description: "",
      order: topic.seqNo,
      problems: topic.questions.map((question) => ({
        title: question.questionName,
        difficulty: question.level === "Hard" ? "Tough" : question.level,
        youtubeLink: question.solutionLink || "",
        articleLink: question.articleLink || "",
        practiceLink: question.problemLink || "",
        avgTime: question.avgTime || "",
        companyTags:
          question.companyTags?.map((company) => ({
            name: company.name,
          })) || [],
        order: question.seqNo,
      })),
    }));

    await Chapter.deleteMany();
    await Chapter.insertMany(formattedData);
    console.log("Seeded Successfully");
    mongoose.connection.close();
  } catch (error) {
    console.log(error);

    mongoose.connection.close();
  }
};

seedData();
