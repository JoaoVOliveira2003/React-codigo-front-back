import { Router } from "express";
import { tarefaController } from "../controllers/tarefaController";

export const routerTarefa = Router();

routerTarefa.get("/", async (req, res) => await tarefaController.listar(req, res));
routerTarefa.get("/:cod_tarefa", async (req, res) => await tarefaController.buscarPorId(req, res));
routerTarefa.post("/", async (req, res) => await tarefaController.criar(req, res));
routerTarefa.put("/:cod_tarefa", async (req, res) => await tarefaController.atualizar(req, res));
routerTarefa.delete("/:cod_tarefa", async (req, res) => await tarefaController.excluir(req, res));

export default routerTarefa;
