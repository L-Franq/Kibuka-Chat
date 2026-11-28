const path = require("path");
require("dotenv").config({
  path: path.resolve(__dirname, "../../.env"),
});

const { Pool } = require("pg");

const PGdb = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const PG = PGdb.connect((error) => {
  if (error) {
    return console.error("Falha ao conectar: ", error.message);
  }

  console.log("Conexao habitual estabelecida!");
});

module.exports = PG;
