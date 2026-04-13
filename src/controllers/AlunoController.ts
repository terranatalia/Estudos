import { Request, Response } from "express";
import Aluno from "../models/Aluno";
import { CreateAlunoDto } from "../dto/CreateAlunoDto";

export default class AlunoController{
    //metodo de insert aluno
    static async create(req: Request<CreateAluno>, res: Response): Promise<void>{
        const {nome, sobrenome} = req.body;
        if(!nome){
            res.status(422).json({message: "nome obrigatório"});
            return;
        }

         if(!sobrenome){
            res.status(422).json({message: "sobrenome obrigatório"});
            return;
        }

        try {
            await Aluno.create({ nome, sobrenome });

            res.status(201).json({message: "Aluno criado com sucesso"});

        } catch (error) {
            res.status(500).json({ message: "Erro interno no srv", error});
        }
    }
    //metodo de update
    static async update(req: Request, res: Response): Promise<void>{}
    //metodo de select aluno
    static async getAll(req: Request, res: Response): Promise<void>{}
    //metodo de select aluno where
    static async getById(req: Request, res: Response): Promise<void>{}
    //metodo de delete aluno
    static async delete(req: Request, res: Response): Promise<void>{}
}