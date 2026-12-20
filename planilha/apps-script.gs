// Recebe os resultados do simulador de atendimento Infornet e grava uma linha por atendimento.
// Cole este código em Extensões > Apps Script da planilha e publique como "App da Web".

const NOME_DA_ABA = 'Resultados';
const CABECALHO = [
  'Data', 'Atendente', 'Nível', 'Cenário', 'Cliente', 'Temperamento', 'Resultado', 'Nota da IA (0 a 10)',
  'Empatia e controle emocional', 'Diagnóstico e perguntas', 'Valor da Infornet', 'Objeções e negociação', 'Condução e fechamento',
  'Pontos fortes', 'Para melhorar', 'Frase sugerida', 'Mensagens do atendente', 'Conversa completa', 'Comentários da IA por critério'
];

function doPost(e) {
  const trava = LockService.getScriptLock();
  trava.waitLock(30000);
  try {
    const d = JSON.parse(e.postData.contents);
    const planilha = SpreadsheetApp.getActiveSpreadsheet();
    let aba = planilha.getSheetByName(NOME_DA_ABA);
    if (!aba) {
      aba = planilha.insertSheet(NOME_DA_ABA);
      aba.appendRow(CABECALHO);
      aba.setFrozenRows(1);
      aba.getRange(1, 1, 1, CABECALHO.length).setFontWeight('bold');
    }
    const criterios = d.criterios || [];
    const nota = (i) => (criterios[i] ? criterios[i].nota : '');
    aba.appendRow([
      d.data, d.atendente, d.nivel, d.cenario, d.cliente, d.temperamento, d.resultado, d.nota,
      nota(0), nota(1), nota(2), nota(3), nota(4),
      d.pontosFortes, d.melhorar, d.fraseExemplo, d.mensagensDoAtendente, d.conversa,
      criterios.map((c) => c.nome + ': ' + c.comentario).join('\n')
    ]);
    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } finally {
    trava.releaseLock();
  }
}

// Abrir o link no navegador mostra esta mensagem: serve para conferir se a publicação deu certo.
function doGet() {
  return ContentService.createTextOutput('Planilha do simulador Infornet funcionando.');
}
