import express from "express";
import cors from "cors";
import morgan from "morgan";
import cuentasRouter from "./routes/cuentas.routes.js";
import { obtenerBalanceActivo } from "./controllers/cuentas.controller.js";

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.get("/", (_req, res) => {
  res.json({
    ok: true,
    service: "API Parcial II",
    docs: ["/cuentas", "/cuentas/:id", "/cuentas?queryParam=", "/cuentasBalance"]
  });
});

app.use("/cuentas", cuentasRouter);
app.get("/cuentasBalance", obtenerBalanceActivo);

export default app;
