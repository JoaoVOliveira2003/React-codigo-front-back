import type { Request, Response } from "express";
import { Tarefa } from "../models/Tarefa";

export const tarefaController = {
  async listar(req: Request, res: Response) {
    try {
      const tarefas = await Tarefa.findAll();
      return res.json(tarefas);
    } catch (error) {
      console.error("Erro ao listar tarefas", error);
      return res.status(500).json({ erro: "Erro inesperado no servidor." });
    }
  },

  async buscarPorId(req: Request, res: Response) {
    try {
      const tarefa = await Tarefa.findByPk(req.params.cod_tarefa);

      if (!tarefa) {
        return res.status(404).json({ erro: "Tarefa não encontrada." });
      }

      return res.json(tarefa);
    } catch (error) {
      console.error("Erro ao buscar tarefa", error);
      return res.status(500).json({ erro: "Erro inesperado no servidor." });
    }
  },

  async criar(req: Request, res: Response) {
    try {
      const { titulo_tarefa, desc_tarefa, ativo } = req.body;

      if (!titulo_tarefa) {
        return res.status(400).json({ erro: "titulo_tarefa é obrigatório." });
      }

      const tarefa = await Tarefa.create({ titulo_tarefa, desc_tarefa, ativo });
      return res.status(201).json(tarefa);
    } catch (error) {
      console.error("Erro ao criar tarefa", error);
      return res.status(500).json({ erro: "Erro inesperado no servidor." });
    }
  },

  async atualizar(req: Request, res: Response) {
    try {
      const tarefa = await Tarefa.findByPk(req.params.cod_tarefa);

      if (!tarefa) {
        return res.status(404).json({ erro: "Tarefa não encontrada." });
      }

      const { titulo_tarefa, desc_tarefa, ativo } = req.body;
      await tarefa.update({ titulo_tarefa, desc_tarefa, ativo });
      return res.json(tarefa);
    } catch (error) {
      console.error("Erro ao atualizar tarefa", error);
      return res.status(500).json({ erro: "Erro inesperado no servidor." });
    }
  },

  async excluir(req: Request, res: Response) {
    try {
      const tarefa = await Tarefa.findByPk(req.params.cod_tarefa);

      if (!tarefa) {
        return res.status(404).json({ erro: "Tarefa não encontrada." });
      }

      await tarefa.destroy();
      return res.status(204).send();
    } catch (error) {
      console.error("Erro ao excluir tarefa", error);
      return res.status(500).json({ erro: "Erro inesperado no servidor." });
    }
  },
};
