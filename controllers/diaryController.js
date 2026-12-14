const asyncHandler = require("express-async-handler");
const Diary = require("../models/diaryModel");

// 일기 리스트 - GET /diaries
const getAllDiaries = asyncHandler(async (req, res) => {
  const diaries = await Diary.find().sort({ createdAt: -1 });
  res.render("index", { diaries });
});

// 일기 쓰기 폼 - GET /diaries/add
const addDiaryForm = (req, res) => {
  res.render("add");
};

// 일기 쓰기 - POST /diaries/add
const createDiary = asyncHandler(async (req, res) => {
  const { title, content } = req.body;
  if (!title || !content) {
    return res.status(400).send("제목과 내용을 모두 입력하세요");
  }
  await Diary.create({ title, content });
  res.redirect("/diaries");
});

// 일기 수정 폼 - GET /diaries/:id
const getDiary = asyncHandler(async (req, res) => {
  const diary = await Diary.findById(req.params.id);
  if (!diary) {
    return res.status(404).send("일기를 찾을 수 없습니다");
  }
  res.render("update", { diary });
});

// 일기 수정하기 - PUT /diaries/:id
const updateDiary = asyncHandler(async (req, res) => {
  const { title, content } = req.body;
  await Diary.findByIdAndUpdate(
    req.params.id,
    { title, content },
    { runValidators: true }
  );
  res.redirect("/diaries");
});

// 일기 삭제하기 - DELETE /diaries/:id
const deleteDiary = asyncHandler(async (req, res) => {
  await Diary.findByIdAndDelete(req.params.id);
  res.redirect("/diaries");
});

module.exports = {
  getAllDiaries,
  addDiaryForm,
  createDiary,
  getDiary,
  updateDiary,
  deleteDiary,
};
