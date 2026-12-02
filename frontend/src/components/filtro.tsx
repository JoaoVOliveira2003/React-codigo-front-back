
interface Props {
  busca: string;
  setBusca: (valor: string) => void;
  status: string;
  setStatus: (valor: string) => void;
  pesquisar: () => void;
  limparFiltros: () => void;
}

function Filtro({
  busca,
  setBusca,
  status,
  setStatus,
  pesquisar,
  limparFiltros,
}: Props) {
  return (
    <div className="mb-4 flex flex-wrap items-center gap-3">

      <input
        type="text"
        placeholder="Buscar tarefa..."
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
        className="rounded-lg border border-gray-300 px-4 py-2"
      />

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        className="rounded-lg border border-gray-300 px-4 py-2"
      >
        <option value="todos">Todos</option>
        <option value="concluido">Concluídos</option>
        <option value="pendente">Pendentes</option>
      </select>

      <button
        onClick={pesquisar}
        className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
      >
        Pesquisar
      </button>

      <button
        onClick={limparFiltros}
        className="rounded-lg bg-gray-200 px-4 py-2 text-gray-700 hover:bg-gray-300"
      >
        Limpar filtros
      </button>

    </div>
  );
}

export default Filtro;
