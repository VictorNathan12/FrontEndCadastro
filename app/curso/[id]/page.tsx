"use client";

import { Curso } from "@/interface/cursos";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { getCurso } from "./actions";
import Link from "next/link";
import { PenBox } from "lucide-react";

export default function CursoPage() {
  const { id } = useParams();
  const router = useRouter();

  const [curso, setCurso] = useState({} as Curso);

  useEffect(() => {
    getCurso(Number(id)).then(setCurso);
  }, [id]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-indigo-950 via-indigo-800 to-blue-900 p-10">
      <div className="w-full max-w-xl">
      
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-3xl font-bold text-white tracking-tight">Cursos</h1>
            <p className="text-indigo-300 text-sm mt-1">Informações do curso</p>
            <div className="mt-2 w-10 h-0.5 bg-indigo-400 rounded-full" />
            <Link href={`/cursos/${id}/editar`}>
              <PenBox />
            </Link>
          </div>
          

          <button
            onClick={() => router.push("/cursos")}
            className="bg-indigo-900/60 hover:bg-indigo-700/60 border border-indigo-600/40 hover:border-indigo-400/60 text-white px-4 py-2 rounded-xl text-sm transition-all duration-200 backdrop-blur-sm"
          >
            ← Voltar
          </button>
          
        </div>

        <div className="bg-indigo-800/40 backdrop-blur-md border border-indigo-600/30 rounded-2xl p-6 shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Campo label="Nome" value={curso.nome} />
            <Campo label="Descrição" value={curso.descricao} />
            <Campo label="Carga Horária" value={curso.cargaHoraria} />
            <Campo label="Professor" value={curso.professor} />
          </div>
          
        </div>
      
      </div>
    </div>
  );
}

function Campo({ label, value }: { label: string; value?: string | number }) {
  return (
    <div className="bg-indigo-700/40 hover:bg-indigo-600/40 border border-indigo-500/30 p-4 rounded-xl transition-colors duration-200">
      <p className="text-xs text-indigo-300 mb-1 uppercase tracking-wider">{label}</p>
      <p className="text-white text-base font-medium">{value || "—"}</p>
    </div>

    
  );
}