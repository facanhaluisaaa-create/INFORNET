// Onde ficam os resultados. Na Vercel, usa o banco Redis da Upstash (Storage > Upstash Redis).
// Sem banco configurado, guarda só na memória do servidor: serve para testar, mas some ao reiniciar.
import { Redis } from "@upstash/redis";

const CHAVE = "infornet:resultados";
const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
const redis = url && token ? new Redis({ url, token }) : null;
const memoria = [];

export const bancoConfigurado = Boolean(redis);

export async function salvarResultado(registro) {
  if (redis) await redis.lpush(CHAVE, JSON.stringify(registro));
  else memoria.unshift(registro);
}

export async function listarResultados() {
  if (!redis) return memoria.slice();
  const itens = await redis.lrange(CHAVE, 0, -1);
  // O cliente da Upstash já converte JSON salvo em objeto; texto puro é convertido aqui.
  return itens.map((x) => (typeof x === "string" ? JSON.parse(x) : x));
}

export async function apagarResultado(id) {
  if (!redis) {
    const i = memoria.findIndex((r) => r.id === id);
    if (i !== -1) memoria.splice(i, 1);
    return;
  }
  const itens = await redis.lrange(CHAVE, 0, -1);
  for (const x of itens) {
    const r = typeof x === "string" ? JSON.parse(x) : x;
    if (r.id === id) await redis.lrem(CHAVE, 1, typeof x === "string" ? x : JSON.stringify(x));
  }
}

// Acrescenta dados a um resultado já salvo (ex.: a avaliação final do instrutor).
export async function atualizarResultado(id, mudancas) {
  if (!redis) {
    const r = memoria.find((x) => x.id === id);
    if (!r) return false;
    Object.assign(r, mudancas);
    return true;
  }
  const itens = await redis.lrange(CHAVE, 0, -1);
  for (let i = 0; i < itens.length; i++) {
    const r = typeof itens[i] === "string" ? JSON.parse(itens[i]) : itens[i];
    if (r.id === id) {
      await redis.lset(CHAVE, i, JSON.stringify({ ...r, ...mudancas }));
      return true;
    }
  }
  return false;
}

// ---------- Feedback dos atendentes sobre o treino ----------
const CHAVE_FEEDBACK = "infornet:feedbacks";
const memoriaFeedback = [];

export async function salvarFeedback(registro) {
  if (redis) await redis.lpush(CHAVE_FEEDBACK, JSON.stringify(registro));
  else memoriaFeedback.unshift(registro);
}

export async function listarFeedbacks() {
  if (!redis) return memoriaFeedback.slice();
  const itens = await redis.lrange(CHAVE_FEEDBACK, 0, -1);
  return itens.map((x) => (typeof x === "string" ? JSON.parse(x) : x));
}

async function apagarDaLista(chave, memoriaLista, manter) {
  if (!redis) {
    for (let i = memoriaLista.length - 1; i >= 0; i--) if (!manter(memoriaLista[i])) memoriaLista.splice(i, 1);
    return;
  }
  const itens = await redis.lrange(chave, 0, -1);
  for (const x of itens) {
    const r = typeof x === "string" ? JSON.parse(x) : x;
    if (!manter(r)) await redis.lrem(chave, 1, typeof x === "string" ? x : JSON.stringify(x));
  }
}

export async function apagarFeedback(id) {
  await apagarDaLista(CHAVE_FEEDBACK, memoriaFeedback, (r) => r.id !== id);
}

// Apaga todos os resultados e feedbacks de um nome (útil para limpar os testes antes da aula).
export async function apagarAtendente(chaveNome, normalizar) {
  await apagarDaLista(CHAVE, memoria, (r) => normalizar(r.nome) !== chaveNome);
  await apagarDaLista(CHAVE_FEEDBACK, memoriaFeedback, (r) => normalizar(r.nome) !== chaveNome);
}
