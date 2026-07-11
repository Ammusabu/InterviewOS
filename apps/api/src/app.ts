import express from "express";
import helmet from "helmet";
import cors from "cors";

const app = express();

// Security headers
app.use(helmet());

// Allow cross-origin requests
app.use(cors());

// Parse JSON request bodies
app.use(express.json());

app.get("/health", (_req, res) => {
  res.status(200).json({
    status: "ok",
  });
});

export default app;