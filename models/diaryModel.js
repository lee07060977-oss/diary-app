const mongoose = require("mongoose");

const diarySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "제목은 꼭 입력해야 합니다"],
    },
    content: {
      type: String,
      required: [true, "내용은 꼭 입력해야 합니다"],
    },
  },
  { timestamps: true } // createdAt, updatedAt 자동 생성
);

const Diary = mongoose.model("Diary", diarySchema);

module.exports = Diary;
