import { Router } from "express";
import { listarCuentas, obtenerCuentaPorId, buscarCuentas } from "../controllers/cuentas.controller.js";

const router = Router();

router.get("/", (req, res) => {
  if (req.query.queryParam) return buscarCuentas(req, res);
  return listarCuentas(req, res);
});

router.get("/:id", obtenerCuentaPorId);

export default router;
