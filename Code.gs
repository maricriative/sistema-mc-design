// ===== MARI CRIATIVE DESIGN — Sincronização (Google Apps Script) =====
// 1) Acesse script.google.com > abra o projeto > apague tudo e cole este código.
// 2) Troque a CHAVE abaixo pela MESMA senha que você já usa.
// 3) Implantar > Gerenciar implantações > lápis (editar) > Versão: Nova versão > Implantar.
//    Assim o link /exec continua o mesmo.
const CHAVE = 'troque-esta-chave';
function arq_() {
  const i = DriveApp.getFilesByName('mari_data.json');
  return i.hasNext() ? i.next() : DriveApp.createFile('mari_data.json', '{}');
}
function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
function doGet(e) {
  if (e.parameter.k !== CHAVE) return json_({ erro: 1 });
  const d = JSON.parse(arq_().getBlob().getDataAsString() || '{}');
  d.now = Date.now(); // horário do servidor, para corrigir o relógio dos PCs
  return json_(d);
}
function doPost(e) {
  const l = LockService.getScriptLock(); l.waitLock(10000);
  try {
    const b = JSON.parse(e.postData.contents);
    if (b.k !== CHAVE) return json_({ erro: 1 });
    arq_().setContent(JSON.stringify(b.d));
    return json_({ ok: 1 });
  } finally { l.releaseLock(); }
}
