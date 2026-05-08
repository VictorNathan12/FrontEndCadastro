"use client"

import { useState } from "react";
import { useRouter } from "next/navigation";

interface Props {
  onSend: (email: string, password: string) => Promise<string | void>;
}

export default function LoginForm({ onSend }: Props) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState("");

  async function handleSubmit() {
    setErro("");

    if (!email || !password) {
      setErro("Preencha todos os campos.");
      return;
    }

    setLoading(true);
    const response = await onSend(email, password);
    setLoading(false);

    if (response) {
      setErro("Informações erradas, tente novamente.");
      return;
    }

    router.push("/");
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-indigo-900 via-indigo-800 to-indigo-950 p-6">

      <div className="w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-10 flex flex-col gap-6">

        <div className="flex flex-col items-center gap-1 mb-2">
          <h1 className="text-4xl font-bold text-white">Sistema Alunos</h1>
          <p className="text-white/60 text-sm">Bem-vindo de volta!</p>
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-white/70 text-xs font-medium uppercase tracking-wider">
              Email
            </label>
            <input
              type="email"
              placeholder="seu@email.com"
              className="w-full p-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/30 outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition duration-200"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-white/70 text-xs font-medium uppercase tracking-wider">
              Senha
            </label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full p-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/30 outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition duration-200"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            />
          </div>
        </div>

        {erro && (
          <div className="flex items-center gap-2 bg-red-500/20 border border-red-500/40 text-red-300 text-sm rounded-xl px-4 py-3">
            <span>⚠</span>
            <span>{erro}</span>
          </div>
        )}

        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full py-3 rounded-xl bg-indigo-500 hover:bg-indigo-400 active:bg-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold transition-all duration-200 shadow-lg shadow-indigo-900/50"
        >
          {loading ? "Entrando..." : "Entrar"}
        </button>

      </div>
    </div>
  );
}