import { useEffect, useState } from "react";
import { conecta } from "../services/api";
import "./StatusConexao.css";

type Situacao = "carregando" | "conectado" | "desconectado";

function StatusConexao() {
  const [situacao, setSituacao] = useState<Situacao>("carregando");
  const [mensagem, setMensagem] = useState("Conectando ao backend...");

  useEffect(() => {
    let ativo = true;

    conecta().then((resultado) => {
      if (!ativo) return;
      setSituacao(resultado.conectado ? "conectado" : "desconectado");
      setMensagem(resultado.mensagem);
    });

    return () => {
      ativo = false;
    };
  }, []);

  return (
    <div className={`status-conexao status-conexao--${situacao}`}>
      <span className="status-conexao__ponto" />
      <span>{mensagem}</span>
    </div>
  );
}

export default StatusConexao;
