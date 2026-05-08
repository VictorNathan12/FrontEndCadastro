"use client";

import { SubmitEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createCurso } from "./actions";

export default function CadastroPage() {
  const [nome, setNome] = useState("");
  const [professor, setProfessor] = useState("");
  const [cargaHoraria, setCargaHoraria] = useState("");
  const [descricao, setDescricao] = useState("");
  const router = useRouter();

  async function handleSubmit(e: SubmitEvent) {
    e.preventDefault();
    const response = await createCurso({
      nome,
      professor,
      cargaHoraria: Number(cargaHoraria),
      descricao,
    });

    if (!response) {
      setNome("");
      setProfessor("");
      setCargaHoraria("");
      setDescricao("");
      router.push("/cursos");
      return;
    }

    alert(response);
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-indigo-900 via-indigo-800 to-indigo-950 p-10">
      
      <div className="absolute top-6 left-6">
        <Link href="/" className="text-white">
          ← Voltar
        </Link>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-3xl shadow-2xl w-full max-w-md flex flex-col gap-5"
      >
        <h1 className="text-3xl font-bold text-white text-center">
          Cadastro de Curso
        </h1>

        <input
          placeholder="Nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          className="bg-white/10 text-white border border-white/20 rounded-lg px-4 py-2"
        />

        <input
          placeholder="Professor"
          value={professor}
          onChange={(e) => setProfessor(e.target.value)}
          className="bg-white/10 text-white border border-white/20 rounded-lg px-4 py-2"
        />

        <input
          type="number"
          placeholder="Carga Horária"
          value={cargaHoraria}
          onChange={(e) => setCargaHoraria(e.target.value)}
          className="bg-white/10 text-white border border-white/20 rounded-lg px-4 py-2"
        />

        <input
          placeholder="Descricao"
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
          className="bg-white/10 text-white border border-white/20 rounded-lg px-4 py-2"
        />

        <button className="bg-indigo-500 hover:bg-indigo-600 text-white py-2 rounded-lg transition">
          Cadastrar
        </button>
      </form>
    </div>
  );
}