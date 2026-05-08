"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [modal, setModal] = useState(false);
  const router = useRouter();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-linear-to-br from-indigo-900 via-indigo-800 to-indigo-950 p-10 gap-4">
      
      <div className="w-full max-w-3xl bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-10">
        
        <h1 className="text-4xl font-bold text-white mb-2">
          Bem-Vindo ao Sistema de Gerenciamento Escolar!
        </h1>
        <p className="text-white/70 mb-10">
          Gerencie as suas listas
        </p>

        <div className="grid sm:grid-cols-2 gap-6">
          
          <Link href="/cursos">
            <div className="group cursor-pointer p-6 rounded-2xl bg-white/10 border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105">
              <h2 className="text-xl font-semibold text-white mb-2">Cursos</h2>
              <p className="text-white/60 text-sm mb-4">Ver cursos disponíveis</p>
              <div className="h-0.5 w-0 bg-indigo-400 transition-all duration-500 group-hover:w-full"></div>
            </div>
          </Link>

          <Link href="/curso/cadastro">
            <div className="group cursor-pointer p-6 rounded-2xl bg-white/10 border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105">
              <h2 className="text-xl font-semibold text-white mb-2">Criar Curso</h2>
              <p className="text-white/60 text-sm mb-4">Adicionar novo curso</p>
              <div className="h-0.5 w-0 bg-indigo-400 transition-all duration-500 group-hover:w-full"></div>
            </div>
          </Link>

          <Link href="/alunos">
            <div className="group cursor-pointer p-6 rounded-2xl bg-white/10 border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105">
              <h2 className="text-xl font-semibold text-white mb-2">Alunos</h2>
              <p className="text-white/60 text-sm mb-4">Ver alunos cadastrados</p>
              <div className="h-0.5 w-0 bg-indigo-400 transition-all duration-500 group-hover:w-full"></div>
            </div>
          </Link>

          <Link href="/aluno/cadastro">
            <div className="group cursor-pointer p-6 rounded-2xl bg-white/10 border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105">
              <h2 className="text-xl font-semibold text-white mb-2">Cadastrar Aluno</h2>
              <p className="text-white/60 text-sm mb-4">Adicionar novo aluno</p>
              <div className="h-0.5 w-0 bg-indigo-400 transition-all duration-500 group-hover:w-full"></div>
            </div>
          </Link>

        </div>
      </div>

      <button
        onClick={() => setModal(true)}
        className="px-8 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 active:bg-red-800 text-white font-semibold text-sm transition-all duration-200 shadow-lg"
      >
        Sair
      </button>

      {modal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-indigo-950 border border-indigo-700/50 rounded-2xl p-8 shadow-2xl flex flex-col items-center gap-6 w-80">
            <p className="text-white text-lg font-semibold text-center">
              Deseja sair da conta?
            </p>
            <div className="flex gap-4 w-full">
              <button
                onClick={() => router.push("/login")}
                className="flex-1 py-2 rounded-xl bg-red-500 hover:bg-red-600 text-white font-medium transition-all duration-200"
              >
                Sim
              </button>
              <button
                onClick={() => setModal(false)}
                className="flex-1 py-2 rounded-xl border border-indigo-600 hover:bg-indigo-800 text-white font-medium transition-all duration-200"
              >
                Não
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}