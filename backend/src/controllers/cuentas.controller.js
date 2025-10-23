import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dataPath = path.join(__dirname, "../data/cuentas.json");
const cuentas = JSON.parse(fs.readFileSync(dataPath, "utf8"));

export const listarCuentas = (req, res) => {
  res.json({ count: cuentas.length, data: cuentas });
};

export const obtenerCuentaPorId = (req, res) => {
  const cuenta = cuentas.find(c => String(c._id) === String(req.params.id));
  res.json({ finded: Boolean(cuenta), account: cuenta ?? null });
};

export const buscarCuentas = (req, res) => {
  const { queryParam } = req.query;
  if (!queryParam) return res.status(400).json({ message: "Falta queryParam" });

  const q = String(queryParam).toLowerCase();

  const match = cuentas.filter(c => {
    const idOk = String(c._id).toLowerCase() === q;             
    const nameOk = String(c.client ?? "").toLowerCase().includes(q); 
    const genderOk = String(c.gender ?? "").toLowerCase() === q;  
    return idOk || nameOk || genderOk;
  });

  if (match.length === 0) return res.json({ finded: false, data: [] });
  if (match.length === 1) return res.json({ finded: true, account: match[0] });
  return res.json({ finded: true, data: match });
};

export const obtenerBalanceActivo = (req, res) => {
  const activas = cuentas.filter(c => c.isActive === true);
  const total = activas.reduce((acc, c) => acc + Number(c.balance || 0), 0);
  res.json({ status: activas.length > 0, accountBalance: Number(total.toFixed(2)) });
};
