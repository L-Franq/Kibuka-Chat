const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(404).json({ message: "Chave de acesso em falta." });
    }

    const parts = authHeader.split(" ");
    const token = parts[1];

    const decoded = jwt.decode(token);

    req.name = decoded.name;
    req.id = decoded.id;
    req.exID = decoded.exID;

    next();
  } catch (error) {
    console.error("token error: ", error);
    return res.status(403).json({ message: "Credenciais em falta." });
  }
};

module.exports = { authMiddleware };
