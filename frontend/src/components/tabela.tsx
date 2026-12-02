
import type { Props } from "../Interface/tarefaInterface";

function Tabela({ tarefas }: Props) {
  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-sm">
      <table className="w-full text-left text-sm text-gray-600">
        <thead className="bg-gray-100 text-xs uppercase text-gray-700">
          <tr>
            <th className="px-6 py-3">ID</th>
            <th className="px-6 py-3">Título</th>
            <th className="px-6 py-3">Descrição</th>
            <th className="px-6 py-3">Feito</th>
          </tr>
        </thead>

        <tbody>
          {tarefas.length > 0 ? (
            tarefas.map((tarefa) => (
              <tr
                key={tarefa.id}
                className="border-b border-gray-200 bg-white hover:bg-gray-50"
              >
                <td className="px-6 py-4">{tarefa.id}</td>

                <td className="px-6 py-4 font-medium text-gray-900">
                  {tarefa.titulo}
                </td>

                <td className="px-6 py-4">{tarefa.desc}</td>

                <td className="px-6 py-4">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      tarefa.feito
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {tarefa.feito ? "Concluído" : "Pendente"}
                  </span>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan={4}
                className="px-6 py-8 text-center text-gray-500"
              >
                Nenhuma tarefa encontrada.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Tabela;
