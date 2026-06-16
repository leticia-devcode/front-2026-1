import { useNavigate, useOutletContext } from "react-router";
import { useForm } from "react-hook-form";
import { criarRequerimento } from "../services/requerimentoService";

function RequerimentoForm() {
  const navigate = useNavigate();
  const { onCreated } = useOutletContext();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      tipo: "",
      descricao: "",
    },
  });

  const onSubmit = async (data) => {
    const novoRequerimento = {
      tipo: data.tipo,
      descricao: data.descricao,
      dataSolicitacao: new Date().toLocaleDateString("pt-BR"),
      situacao: "Pendente",
    };

    try {
      const criado = await criarRequerimento(novoRequerimento);
      if (onCreated) {
        onCreated(criado);
      }
      reset();
      navigate("/requerimentos");
    } catch (error) {
      console.error("Erro ao criar requerimento:", error);
    }
  };

  return (
    <section className="p-4 bg-white rounded-lg shadow-sm mt-6">
      <header className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold">Novo Requerimento</h2>
          <p className="text-sm text-slate-500">Preencha os dados e envie sua solicitação.</p>
        </div>
        <button
          type="button"
          className="text-blue-600 hover:text-blue-800"
          onClick={() => navigate("/requerimentos")}
        >
          Voltar
        </button>
      </header>

      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)} noValidate>
        <div>
          <label className="block text-sm font-medium text-slate-700" htmlFor="tipo">
            Tipo de requerimento
          </label>
          <select
            id="tipo"
            {...register("tipo", { required: "Tipo de Requerimento é obrigatório." })}
            className="mt-1 block w-full rounded-md border border-slate-300 bg-white px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none"
          >
            <option value="">Selecione um tipo...</option>
            <option value="Trancamento de matrícula">Trancamento de matrícula</option>
            <option value="Dispensa de disciplina">Dispensa de disciplina</option>
            <option value="Renovação de matrícula">Renovação de matrícula</option>
            <option value="Revisão de menção">Revisão de menção</option>
          </select>
          {errors.tipo && (
            <p className="mt-1 text-sm text-red-600">{errors.tipo.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700" htmlFor="descricao">
            Descrição
          </label>
          <textarea
            id="descricao"
            {...register("descricao", {
              required: "Descrição é obrigatória.",
              minLength: {
                value: 10,
                message: "Descrição deve ter ao menos 10 caracteres.",
              },
            })}
            rows="4"
            className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none"
            placeholder="Explique o motivo do requerimento"
          />
          {errors.descricao && (
            <p className="mt-1 text-sm text-red-600">{errors.descricao.message}</p>
          )}
        </div>

        <div className="flex gap-3">
          <button
            type="button"
            className="inline-flex items-center rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            onClick={() => navigate("/requerimentos")}
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="inline-flex items-center rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Salvar
          </button>
        </div>
      </form>
    </section>
  );
}

export default RequerimentoForm;
