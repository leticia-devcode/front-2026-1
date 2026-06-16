const API_URL = "http://localhost:3000/requerimentos";

export async function listarRequerimentos() {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error("Falha ao buscar requerimentos");
  }
  return response.json();
}

export async function criarRequerimento(requerimento) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(requerimento),
  });

  if (!response.ok) {
    throw new Error("Falha ao criar requerimento");
  }

  return response.json();
}
