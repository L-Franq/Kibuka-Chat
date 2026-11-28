const prisma = require("../config/db");

const criarPost = async (req, res) => {
  try {
    const { content } = req.body;

    if (!content) {
      return res
        .status(400)
        .json({ message: "Post vazio. Escreva qualquer coisa!" });
    }

    const authorId = req.id;

    if (!authorId) {
      return res
        .status(404)
        .json({ message: "Usuario sem ID de identificacao." });
    }

    const post = prisma.post.create({
      content,
      authorId,
    });

    return res.status(201).json({ message: "Postado feito!", dados: post });
  } catch (error) {
    if (error.code === "P2002") {
      return res.status(409).json({ message: "Falha interna ao enviar post." });
    }

    console.error(error);
    return res.status(500).json({
      message: "Probelmas com a conexao. Verifique as definicoes de internet!",
    });
  }
};

const todosPosts = async (req, res) => {
  try {
    const posts = await prisma.post.findMany({ orderBy: "desc" });

    if (posts.length <= 0) {
      return res
        .status(400)
        .json({ message: "Ainda nao ha posts disponiveis." });
    }

    return res.status(200).json({ dados: posts });
  } catch (error) {
    if (error.code === "P2002") {
      return res
        .status(408)
        .json({ message: "Falha interna ao buscar posts." });
    }

    console.error("Falha Buscar Posts: ", error);
    return res
      .status(500)
      .json({
        message: "Falha com a conexao. Verifique suas definicoes de internet!",
      });
  }
};

module.exports = { criarPost, todosPosts };
