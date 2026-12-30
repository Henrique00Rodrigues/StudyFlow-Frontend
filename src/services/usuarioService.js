import { API_URL } from "./api";

export async function buscarDadosUsuario() {
  const response = await fetch(`${API_URL}/usuarios/me`, {
    method: "GET",
    credentials: "include",
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.mensagem || "Erro ao buscar dados do usuário.");
  }

  return data.usuario;
}

export async function atualizarUsuario(apelido) {
  const response = await fetch(`${API_URL}/usuarios/me`, {
    method: "PATCH",

    headers: {
      "Content-Type": "application/json",
    },

    credentials: "include",

    body: JSON.stringify({
      apelido,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.mensagem || "Erro ao atualizar perfil.");
  }

  return data.usuario;
}

export async function deletarUsuario() {
  const response = await fetch(`${API_URL}/usuarios/me`, {
    method: "DELETE",
    credentials: "include",
  });

  if (!response.ok) {
    let mensagem = "Erro ao excluir conta.";

    try {
      const data = await response.json();
      mensagem = data.mensagem || mensagem;
    } catch {
      // A resposta pode não possuir JSON.
    }

    throw new Error(mensagem);
  }

  return true;
}

export async function atualizarFotoPerfil(arquivo) {
  const formData = new FormData();

  formData.append("fotoPerfil", arquivo);

  const response = await fetch(`${API_URL}/usuarios/foto-perfil`, {
    method: "PATCH",
    credentials: "include",
    body: formData,
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    if (response.status === 413) {
      throw new Error("Imagem muito grande.");
    }

    throw new Error(data?.mensagem || "Erro ao atualizar foto de perfil.");
  }

  return data;
}
