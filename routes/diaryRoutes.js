const express = require("express");
const router = express.Router();
const {
  getAllDiaries,
  addDiaryForm,
  createDiary,
  getDiary,
  updateDiary,
  deleteDiary,
} = require("../controllers/diaryController");

router.route("/").get(getAllDiaries);
router.route("/add").get(addDiaryForm).post(createDiary);
router.route("/:id").get(getDiary).put(updateDiary).delete(deleteDiary);

module.exports = router;
