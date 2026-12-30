export const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:3000/api";

export function obterUrlFotoPerfil(fotoPerfilUrl) {
  if (!fotoPerfilUrl) {
    return null;
  }

  const versao = fotoPerfilUrl.split("/").pop();

  return `${API_URL}/usuarios/foto-perfil?v=${encodeURIComponent(versao)}`;
}
