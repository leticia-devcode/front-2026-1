import { Outlet, useNavigate } from "react-router";
import { useEffect, useState } from "react";
import Main from "../components/Main";
import Tabela from "../components/Tabela";
import { listarRequerimentos } from "../services/requerimentoService";

function Requerimentos() {
  const [requerimentos, setRequerimentos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const colunas = ["Tipo de Requerimento", "Data de Solicitação", "Situação"];

  useEffect(() => {
    const carregarRequerimentos = async () => {
      try {
        const data = await listarRequerimentos();
        setRequerimentos(
          data.map((item) => [item.tipo, item.dataSolicitacao, item.situacao])
        );
      } catch (err) {
        console.error(err);
        setError("Não foi possível carregar os requerimentos.");
      } finally {
        setLoading(false);
      }
    };

    carregarRequerimentos();
  }, []);

  const handleCreated = (novoRequerimento) => {
    setRequerimentos((prev) => [
      ...prev,
      [novoRequerimento.tipo, novoRequerimento.dataSolicitacao, novoRequerimento.situacao],
    ]);
  };

  return (
    <section>
      <Main titulo="Meus requerimentos" subtitulo="Faça solicitações online para a secretaria">
        {error && (
          <p className="m-4 rounded-md bg-red-50 p-3 text-sm text-red-700">{error}</p>
        )}

        <Tabela colunas={colunas} dados={requerimentos} />

        {loading && (
          <p className="m-4 text-sm text-slate-600">Carregando requerimentos...</p>
        )}

        <button
          type="button"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5rem",
            backgroundColor: "#2563eb",
            color: "#ffffff",
            border: "none",
            borderRadius: "0.5rem",
            padding: "0.75rem 1rem",
            fontWeight: 700,
            cursor: "pointer",
            marginTop: "1rem",
          }}
          onClick={() => navigate("novo")}
        >
          ➕ Novo Requerimento
        </button>

        <Outlet context={{ onCreated: handleCreated }} />
      </Main>
    </section>
  );
}

export default Requerimentos;
