// ===== MARI CRIATIVE DESIGN — Sincronização (Google Apps Script) =====
// 1) Acesse script.google.com > Novo projeto > apague tudo e cole este código.
// 2) Troque a CHAVE abaixo por uma senha sua (a mesma será digitada no sistema).
// 3) Implantar > Nova implantação > tipo "App da Web" > Executar como: Eu >
//    Quem pode acessar: Qualquer pessoa > Implantar > autorize > copie o link /exec.
// 4) No sistema, em Config., cole o link e a chave nos DOIS computadores.
const CHAVE = 'troque-esta-chave';
function arq_() {
  const i = DriveApp.getFilesByName('mari_data.json');
  return i.hasNext() ? i.next() : DriveApp.createFile('mari_data.json', '{}');
}
function doGet(e) {
  if (e.parameter.k !== CHAVE) return ContentService.createTextOutput('{"erro":1}');
  return ContentService.createTextOutput(arq_().getBlob().getDataAsString()).setMimeType(ContentService.MimeType.JSON);
}
function doPost(e) {
  const l = LockService.getScriptLock(); l.waitLock(10000);
  try {
    const b = JSON.parse(e.postData.contents);
    if (b.k !== CHAVE) return ContentService.createTextOutput('{"erro":1}');
    arq_().setContent(JSON.stringify(b.d));
    return ContentService.createTextOutput('{"ok":1}');
  } finally { l.releaseLock(); }
}
