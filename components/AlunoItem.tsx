"use client";

import Link from "next/link";
import { Trash } from "lucide-react";
import { deleteAluno } from "@/app/alunos/actions";
import { useRouter } from "next/navigation";

interface Props {
  id: number;
  nome: string;
}

export default function AlunoItem({ id, nome }: Props) {
  const router = useRouter();

  async function handleDelete() {
    await deleteAluno(id);
    router.refresh();
  }

  return (
    <div className="flex items-center justify-between bg-white/10 border border-white/20 rounded-xl p-4 shadow-md hover:shadow-lg transition-all duration-200">
      
      <Link href={`/aluno/${id}`} className="flex-1">
        <p className="text-white font-medium text-lg truncate">
          {nome}
        </p>
      </Link>

      <button
        onClick={handleDelete}
        className="ml-4 p-2 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500 hover:text-white transition"
      >
        <Trash size={18} />
      </button>
    </div>
  );
}