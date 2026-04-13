import { DataTypes, Model, Optional } from "sequelize";
import db from "../db/conn";
import {IAluno} from "../interfaces/IAluno"

type AlunoCreationAtributes = Optional<IAluno, "id" | "createdAt" | "updatedAt">;

class Aluno extends Model<IAluno, AlunoCreationAtributes>
    implements IAluno {
        public id!: number;
        public nome!: string;
        public sobrenome!: string;
        public readonly createdAt!: Date;
        public readonly updatedAt!: Date;
    }

    Aluno.init(
        {
            id:{
                type: DataTypes.INTEGER.UNSIGNED,
                autoIncrement: true,
                primaryKey: true
            },

            nome:{
                type: DataTypes.STRING,
                allowNull: false
            },

            sobrenome:{
                type: DataTypes.STRING,
                allowNull: false
            },
        },
        {
            sequelize: db,
            tableName: "Alunos"
        }
    );

    export default Aluno;