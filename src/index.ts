import express, { Application, Request, Response } from "express";
import subjectsRouter from "./routers/subjects.router";
import cors from "cors";

const app: Application = express();
const port = 3000;

app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
  }),
);

app.use("/api/subjects", subjectsRouter);

app.get("/", (req: Request, res: Response) => {
  res.send("This os the SMS App");
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
