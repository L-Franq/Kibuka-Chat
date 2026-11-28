const prisma = require("../config/db");
const jwt = require("jsonwebtoken");

const insertUser = async (req, res) => {
  try {
    const { externalId, username } = req.body;

    const user = await prisma.user.create({
      data: {
        externalId,
        username,
      },
    });

    const payload = {
      id: user.id,
      name: user.username,
      exID: user.externalId,
    };

    const token = jwt.sign(payload, process.env.APP_SECRET, {
      expiresIn: "7d",
    });

    return res
      .status(200)
      .json({ message: "Usuario Verificado!", data: user, token: token });
  } catch (error) {
    if (error.code === "P2002") {
      return res.status(409).json({ message: "Falha ao verificar usuario." });
    }
    console.error(error);
    return res
      .status(500)
      .json({ message: "Falha na conexao. Tente mais tarde!" });
  }
};

module.exports = { insertUser };
