import cookieParser from "cookie-parser";
import express from "express";

const app = express();

app
  .use(cookieParser())
  .use(express.raw())
  .use(express.json())
  .use(express.urlencoded());


app.get("/", (_, res) => {
  res.json({
    success: true,
    message: "Welcome to the Node.js application updated!!",
  })
})

export default app;