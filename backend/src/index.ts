import "dotenv/config";
import express from "express";
import cors from "cors";
import { connectDB } from "./db/connection";
import moviesRouter from "./routes/movies";
import interactionsRouter from "./routes/interactions";
import lookupRouter from "./routes/lookup";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", message: "API MovieStream funcionando" });
});

app.use("/api/lookup", lookupRouter);
app.use("/api/movies", moviesRouter);
app.use("/api/interactions", interactionsRouter);

const start = async (): Promise<void> => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Servidor escuchando en http://localhost:${PORT}`);
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Error desconocido";
    console.error("Error al iniciar el servidor:", message);
    process.exit(1);
  }
};

void start();
