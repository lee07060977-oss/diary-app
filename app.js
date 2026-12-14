require("dotenv").config();
const express = require("express");
const path = require("path");
const methodOverride = require("method-override");
const dbConnect = require("./config/dbConnect");

const app = express();

// 뷰 엔진 설정 (EJS)
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// 미들웨어
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method")); // 폼에서 PUT, DELETE 사용

// 요청마다 DB 연결 확인 (Vercel 서버리스 대응)
app.use(async (req, res, next) => {
  try {
    await dbConnect();
    next();
  } catch (err) {
    next(err);
  }
});

// 라우트
app.get("/", (req, res) => res.redirect("/diaries"));
app.use("/diaries", require("./routes/diaryRoutes"));

// 에러 처리
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send("서버 오류: " + err.message);
});

// 로컬 실행용 (Vercel에서는 module.exports 사용)
const port = process.env.PORT || 3000;
if (require.main === module) {
  app.listen(port, () => console.log(`Server running on http://localhost:${port}`));
}

module.exports = app;
