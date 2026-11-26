import jwt from "jsonwebtoken";

export function verifyToken(req, res, next) {
  let token = null;

  const authHeader = req.headers["authorization"] || req.headers["Authorization"];
  if (authHeader) {
    const parts = authHeader.split(" ");
    if (parts.length === 2 && parts[0] === "Bearer") {
      token = parts[1];
    }
  }

  if (!token && req.cookies && req.cookies.token) {
    token = req.cookies.token;
  }

  if (!token) {
    return res.status(401).json({ data: null, message: "Token no proporcionado" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "secreto_default");
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ data: null, message: "Token inválido o expirado" });
  }
}

export default verifyToken;
