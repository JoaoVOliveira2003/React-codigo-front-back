export interface Props {
  busca: string;
  setBusca: (valor: string) => void;
  status: string;
  setStatus: (valor: string) => void;
  pesquisar: () => void;
  limparFiltros: () => void;
}