//arquivo /db/conn.ts
//arquivo de config do banco
import { Sequelize } = require ("sequelize");

const sequelize = new Sequelize(
    "projeto_aluno", //nome do banco
    "root", // user do banco
    "@Aluno2026", //senha do banco

    {
        host: "localhost",
        dialect: "mariadb",
        port: 3306
    }

);

(async () => {

    try {
        await sequelize.authenticate();
        console.log("Conectado com sucesso.")

    } catch (err) {
        console.log("Erro ao conectar ao banco: ", err)
    }


})();

export default sequilize;