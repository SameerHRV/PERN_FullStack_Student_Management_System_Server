import cors from "cors";
import express, { Application, Request, Response } from "express";
import securityMiddleware from "./middleware/security";
import subjectsRouter from "./routers/subjects.router";

const app: Application = express();
const port = 3000;

app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
  }),
);

app.use(express.json());
app.use(securityMiddleware);

app.use("/api/subjects", subjectsRouter);

app.get("/", (req: Request, res: Response) => {
  res.send("This os the SMS App");
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
