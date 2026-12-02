interface Tarefa {
  id: number;
  titulo: string;
  desc: string;
  feito: boolean;
}

export interface Props {
  tarefas: Tarefa[];
}

