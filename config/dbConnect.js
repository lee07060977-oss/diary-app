const mongoose = require("mongoose");
require("dotenv").config();

// DB 주소는 .env(로컬) / Vercel 환경변수에서 읽어옴 → 소스코드에 포함 X
let connecting = null;

const dbConnect = async () => {
  if (mongoose.connection.readyState === 1) return; // 이미 연결됨
  if (!connecting) {
    connecting = mongoose.connect(process.env.DB_CONNECT).then(() => {
      console.log("DB Connected");
    });
  }
  try {
    await connecting;
  } catch (err) {
    connecting = null;
    throw err;
  }
};

module.exports = dbConnect;
