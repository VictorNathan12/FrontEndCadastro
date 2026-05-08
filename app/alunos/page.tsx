import Link from "next/link";
import { getAlunos } from "./actions";
import AlunoItem from "@/components/AlunoItem";

export default async function AlunosPage() {
  const alunos = await getAlunos();

  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-900 via-indigo-800 to-indigo-950 p-10">

      <div className="flex justify-between items-center mb-12">
        
        <div>
          <h1 className="text-5xl font-bold text-white mb-2">
            Alunos
          </h1>
          <p className="text-white/60">
            Gerencie os alunos cadastrados
          </p>

          <div className="mt-3 h-0.75 w-20 bg-indigo-400 rounded-full transition-all duration-500 hover:w-40"></div>
        </div>

        <div className="flex gap-4">
          
          

          <Link
            href="/"
            className="group px-5 py-2 rounded-2xl bg-white/10 text-white border border-white/20 text-sm hover:bg-red-500/80 transition-all duration-300"
          >
            ← Voltar
            <div className="h-0.5 w-0 bg-white mt-1 transition-all duration-500 group-hover:w-full"></div>
          </Link>
        </div>
      </div>

      <div className="bg-white/10 backdrop-blur-2xl p-8 rounded-3xl border border-white/20 shadow-2xl">

        <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {alunos.map((aluno) => (
            <AlunoItem key={aluno.id} nome={aluno.nome} id={aluno.id} />
          ))}
        </ul>

        
      </div>
    </div>
  );
}