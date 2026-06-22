import express, { Application, Request, Response } from "express";

// Initialize Express
const app: Application = express();
const port: number = 8000;

// Middleware
app.use(express.json());

// Basic route
app.get("/", (req: Request, res: Response) => {
  res.send("Student Management App is running!");
});

// Start the server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
  console.log(`URL: http://localhost:${port}/`);
});
