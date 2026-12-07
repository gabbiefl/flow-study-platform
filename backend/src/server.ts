import express from "express";

const app = express();
const PORT = 3333;

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.listen(PORT, () => {
  const PORT = 3333;

  console.log(`Servidor na porta ${PORT}`);
});
