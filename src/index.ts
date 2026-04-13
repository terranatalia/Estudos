import express, { Application } from "express";
import cors from "cors";
import db from "./db/conn";
import AlunoRoutes from "./routes/AlunoRoutes";

const app: Application = express();

app.use(cors());
app.use(express.json());

app.use ("/alunos", AlunoRoutes);

db.sync()
    .then(() => {
        app.listen (5000, () => {
            console.log("Servidor online");
        })
    })
    .catch((error: Error) => console.log("Erro ao sincronizar DB: ", error));

    
