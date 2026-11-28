const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3333";

export interface StatusConexao {
  conectado: boolean;
  mensagem: string;
}

export async function conecta(): Promise<StatusConexao> {
  try {
    const resposta = await fetch(`${API_URL}/api/status`);

    if (!resposta.ok) {
      throw new Error(`Backend respondeu com status ${resposta.status}`);
    }

    const dados = await resposta.json();

    return {
      conectado: true,
      mensagem: dados.mensagem ?? "Backend conectado com sucesso!",
    };
  } catch (erro) {
    console.error("Erro ao conectar com o backend:", erro);

    return {
      conectado: false,
      mensagem: "Não foi possível conectar ao backend",
    };
  }
}
