import express from "express";
import cors from "cors";

const app = express();

app.use(
  cors({
    origin: ["http://localhost:5173"],
  }),
);

app.use(express.json());

app.get("/api/status", (_req, res) => {
  res.json({
    status: "ok",
    mensagem: "Backend conectado com sucesso!",
  });
});

export default app;
