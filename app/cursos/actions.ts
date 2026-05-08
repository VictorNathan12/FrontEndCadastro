"use server";

import { Curso } from "@/interface/cursos";
import { revalidateTag } from "next/cache";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";

export async function getCursos() {
  const cookiesStore = await cookies()
  const token = cookiesStore.get("access_token")?.value

  const response = await fetch("http://localhost:8080/cursos", {
    headers: {
        Authorization: `Bearer ${token}`
    },
    next: { tags : ["listar"] },
  });

    if( response.status === 401) {
      redirect("/login");
    }

    if (response.status === 200) {
      const data = await response.json();
      return data as Curso[];
    }
    
    console.error(response);
    return [];
  }
  
  export async function deleteCurso(id: number) {
    const cookiesStore = await cookies()
    const token = cookiesStore.get("access_token")?.value
    
    const response = await fetch(`http://localhost:8080/cursos/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`
      },
    });

    const data = await response.json();

  if (response.status === 200) {
    revalidateTag("listar", "max");
    return;
  }

  if (response.status === 401) {
    redirect("/login");
  }
  return data;
}