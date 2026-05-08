"use client";

import { Curso } from "@/interface/cursos";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { getCurso, updateCurso } from "../actions";

export default function EditarCursoPage() {
  const { id } = useParams();
  const router = useRouter();

  const [curso, setCurso] = useState<Curso>({} as Curso);

  useEffect(() => {
    async function fetchCurso() {
      const data = await getCurso(Number(id));
      setCurso(data);
    }

    fetchCurso();
  }, [id]);

  function handleChange(value: string | number, field: keyof Curso) {
    setCurso((prev) => ({
      ...prev,
      [field]: value,
    }));
  }

  async function handleUpdate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const response = await updateCurso(Number(id), curso);

    if (response) {
      alert(response);
      return;
    }

    router.push(`/curso/${id}`);
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-indigo-950 via-indigo-800 to-blue-900 p-10">
      <div className="w-full max-w-xl">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-3xl font-bold text-white tracking-tight">
              Editar Curso
            </h1>

            <p className="text-indigo-300 text-sm mt-1">
              Atualize as informações
            </p>

            <div className="mt-2 w-10 h-0.5 bg-indigo-400 rounded-full" />
          </div>

          <button
            type="button"
            onClick={() => router.push("/cursos")}
            className="bg-indigo-900/60 hover:bg-indigo-700/60 border border-indigo-600/40 hover:border-indigo-400/60 text-white px-4 py-2 rounded-xl text-sm transition-all duration-200 backdrop-blur-sm"
          >
            ← Voltar
          </button>
        </div>

        <form
          onSubmit={handleUpdate}
          className="bg-indigo-800/40 backdrop-blur-md border border-indigo-600/30 rounded-2xl p-6 shadow-2xl flex flex-col gap-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-indigo-300 text-xs font-medium uppercase tracking-wider">
                Nome
              </label>

              <input
                value={curso.nome || ""}
                onChange={(e) => handleChange(e.target.value, "nome")}
                className="w-full bg-indigo-900/50 border border-indigo-500/40 focus:border-indigo-300/70 focus:ring-2 focus:ring-indigo-400/20 text-white rounded-xl px-4 py-2.5 text-sm outline-none transition-all duration-200"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-indigo-300 text-xs font-medium uppercase tracking-wider">
                Professor
              </label>

              <input
                value={curso.professor || ""}
                onChange={(e) => handleChange(e.target.value, "professor")}
                className="w-full bg-indigo-900/50 border border-indigo-500/40 focus:border-indigo-300/70 focus:ring-2 focus:ring-indigo-400/20 text-white rounded-xl px-4 py-2.5 text-sm outline-none transition-all duration-200"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-indigo-300 text-xs font-medium uppercase tracking-wider">
                Carga Horária
              </label>

              <input
                type="number"
                value={curso.cargaHoraria || ""}
                onChange={(e) =>
                  handleChange(Number(e.target.value), "cargaHoraria")
                }
                className="w-full bg-indigo-900/50 border border-indigo-500/40 focus:border-indigo-300/70 focus:ring-2 focus:ring-indigo-400/20 text-white rounded-xl px-4 py-2.5 text-sm outline-none transition-all duration-200"
              />
            </div>

            <div className="flex flex-col gap-1.5 md:col-span-2">
              <label className="text-indigo-300 text-xs font-medium uppercase tracking-wider">
                Descrição
              </label>

              <textarea
                value={curso.descricao || ""}
                onChange={(e) => handleChange(e.target.value, "descricao")}
                className="w-full bg-indigo-900/50 border border-indigo-500/40 focus:border-indigo-300/70 focus:ring-2 focus:ring-indigo-400/20 text-white rounded-xl px-4 py-2.5 text-sm outline-none transition-all duration-200 min-h-30 resize-none"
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