// POST /api/feedback: o atendente conta, no fim do treino, o que aprendeu, as dúvidas e sugestões.
import { randomUUID } from "node:crypto";
import { responder, lerCorpo, codigoTurmaValido } from "../lib/http.js";
import { salvarFeedback, bancoConfigurado } from "../lib/armazenamento.js";

const texto = (v, max) => String(v || "").trim().slice(0, max);

export default async function handler(req, res) {
  if (req.method !== "POST") return responder(res, 405, { erro: "Use POST." });
  let corpo;
  try { corpo = await lerCorpo(req); } catch { return responder(res, 400, { erro: "Pedido inválido." }); }

  if (!codigoTurmaValido(corpo.codigo)) return responder(res, 401, { erro: "Código da turma incorreto." });
  const nota = Number(corpo.nota);
  const aprendeu = texto(corpo.aprendeu, 3000);
  if (!Number.isInteger(nota) || nota < 1 || nota > 5) return responder(res, 400, { erro: "Escolha uma nota de 1 a 5." });
  if (!aprendeu) return responder(res, 400, { erro: "Conte o que você aprendeu ou vai usar no dia a dia." });

  const registro = {
    id: randomUUID(),
    data: new Date().toISOString(),
    nome: texto(corpo.nome, 80) || "Sem nome",
    sessaoId: texto(corpo.sessaoId, 64),
    modo: texto(corpo.modo, 20),
    atendimentosConcluidos: Math.max(0, Math.min(4, Number(corpo.atendimentosConcluidos) || 0)),
    nota,
    aprendeu,
    duvidas: texto(corpo.duvidas, 3000),
    sugestoes: texto(corpo.sugestoes, 3000),
  };
  try {
    await salvarFeedback(registro);
  } catch (e) {
    console.error("feedback:", e.message);
    return responder(res, 502, { erro: "Não foi possível enviar agora. Tente de novo." });
  }
  responder(res, 200, { ok: true, salvo: bancoConfigurado });
}
