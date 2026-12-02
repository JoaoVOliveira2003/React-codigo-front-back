
import { useState } from "react";

import Filtro from "./components/filtro";
import Tabela from "./components/tabela";
import { tarefas } from "./utils/variaveisTemporarias";

function App() {
  const [busca, setBusca] = useState("");
  const [status, setStatus] = useState("todos");

  const [buscaAplicada, setBuscaAplicada] = useState("");
  const [statusAplicado, setStatusAplicado] = useState("todos");

  function pesquisar() {
    setBuscaAplicada(busca);
    setStatusAplicado(status);
  }

  function limparFiltros() {
    setBusca("");
    setStatus("todos");

    setBuscaAplicada("");
    setStatusAplicado("todos");
  }

  const tarefasFiltradas = tarefas.filter((tarefa) => {
    const correspondeBusca = tarefa.titulo.toLowerCase().includes(buscaAplicada.toLowerCase());
    const correspondeStatus = statusAplicado === "todos" || (statusAplicado === "concluido" && tarefa.feito) || (statusAplicado === "pendente" && !tarefa.feito);
    return correspondeBusca && correspondeStatus;
  });

  return (
    <div className="p-6">
      <Filtro
        busca={busca}
        setBusca={setBusca}
        status={status}
        setStatus={setStatus}
        pesquisar={pesquisar}
        limparFiltros={limparFiltros}
      />

      <Tabela tarefas={tarefasFiltradas} />
    </div>
  );
}

export default App;
