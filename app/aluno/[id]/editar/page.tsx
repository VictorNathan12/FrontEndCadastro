"use client";

import { Aluno } from "@/interface/alunos";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { getAluno, updateAluno } from "../actions";

export default function EditarAlunoPage() {
  const { id } = useParams();
  const router = useRouter();

  const [aluno, setAluno] = useState({} as Aluno);

  useEffect(() => {
    getAluno(Number(id)).then(setAluno);
  }, [id]);

  function handleChange(value: string | number, field: keyof Aluno) {
    setAluno((prev) => ({ ...prev, [field]: value }));
  }

  async function handleUpdate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const response = await updateAluno(Number(id), aluno);
    if (response) {
      alert(response);
      return;
    }
    router.push(`/aluno/${id}`);
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-indigo-950 via-indigo-800 to-blue-900 p-10">
      <div className="w-full max-w-xl">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-3xl font-bold text-white tracking-tight">Editar Aluno</h1>
            <p className="text-indigo-300 text-sm mt-1">Atualize as informações</p>
            <div className="mt-2 w-10 h-0.5 bg-indigo-400 rounded-full" />
          </div>

          <button
            onClick={() => router.push("/alunos")}
            className="bg-indigo-900/60 hover:bg-indigo-700/60 border border-indigo-600/40 hover:border-indigo-400/60 text-white px-4 py-2 rounded-xl text-sm transition-all duration-200 backdrop-blur-sm"
          >
            ← Voltar
          </button>
        </div>

        <form
          className="bg-indigo-800/40 backdrop-blur-md border border-indigo-600/30 rounded-2xl p-6 shadow-2xl flex flex-col gap-6"
          onSubmit={handleUpdate}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-indigo-300 text-xs font-medium uppercase tracking-wider">Nome</label>
              <input
                value={aluno.nome ?? ""}
                onChange={(e) => handleChange(e.target.value, "nome")}
                className="w-full bg-indigo-900/50 border border-indigo-500/40 focus:border-indigo-300/70 focus:ring-2 focus:ring-indigo-400/20 text-white rounded-xl px-4 py-2.5 text-sm outline-none transition-all duration-200"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-indigo-300 text-xs font-medium uppercase tracking-wider">CPF</label>
              <input
                value={aluno.cpf ?? ""}
                type="number"
                onChange={(e) => handleChange(Number(e.target.value), "cpf")}
                className="w-full bg-indigo-900/50 border border-indigo-500/40 focus:border-indigo-300/70 focus:ring-2 focus:ring-indigo-400/20 text-white rounded-xl px-4 py-2.5 text-sm outline-none transition-all duration-200"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-indigo-300 text-xs font-medium uppercase tracking-wider">Idade</label>
              <input
                value={aluno.idade ?? ""}
                type="number"
                onChange={(e) => handleChange(Number(e.target.value), "idade")}
                className="w-full bg-indigo-900/50 border border-indigo-500/40 focus:border-indigo-300/70 focus:ring-2 focus:ring-indigo-400/20 text-white rounded-xl px-4 py-2.5 text-sm outline-none transition-all duration-200"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-indigo-300 text-xs font-medium uppercase tracking-wider">Email</label>
              <input
                value={aluno.email ?? ""}
                type="email"
                onChange={(e) => handleChange(e.target.value, "email")}
                className="w-full bg-indigo-900/50 border border-indigo-500/40 focus:border-indigo-300/70 focus:ring-2 focus:ring-indigo-400/20 text-white rounded-xl px-4 py-2.5 text-sm outline-none transition-all duration-200"
              />
            </div>
          </div>

          <button
            type="submit"
            className="bg-indigo-900/60 hover:bg-indigo-700/60 border border-indigo-600/40 hover:border-indigo-400/60 text-white px-4 py-2 rounded-xl text-sm transition-all duration-200 backdrop-blur-sm"
          >
            Salvar
          </button>
        </form>
      </div>
    </div>
  );
}