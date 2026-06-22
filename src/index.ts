import AgentAPI from "apminsight";
AgentAPI().config();

import { toNodeHandler } from "better-auth/node";
import cors from "cors";
import express, { Application, Request, Response } from "express";
import { auth } from "./lib/auth.js";
import securityMiddleware from "./middleware/security.js";
import subjectsRouter from "./routers/subjects.router.js";

const app: Application = express();
const port = 3000;

app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
  }),
);

app.all("/api/auth/*splat", toNodeHandler(auth));

app.use(express.json());
app.use(securityMiddleware);

app.use("/api/subjects", subjectsRouter);

app.get("/", (req: Request, res: Response) => {
  res.send("This os the SMS App");
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
