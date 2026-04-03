/**
 * Google Apps Script — colar em: Google Sheets → Extensões → Apps Script
 *
 * Após colar o código:
 * 1. Substituir WEBHOOK_URL pela URL pública do servidor (Coolify)
 * 2. Substituir WEBHOOK_SECRET pela mesma chave do .env do servidor
 * 3. Ir em "Triggers" (ícone de relógio) → Add Trigger:
 *    - Função: onFormSubmit
 *    - Evento: From spreadsheet → On form submit
 * 4. Autorizar as permissões quando solicitado
 *
 * IMPORTANTE: Os índices de e.values[] dependem da ordem das colunas
 * na planilha. Após a primeira submissão do form, verifique a planilha
 * e ajuste os índices abaixo se necessário.
 */

var WEBHOOK_URL = "https://SEU-DOMINIO-COOLIFY.com/webhook/form-submission";
var WEBHOOK_SECRET = "singular-backoffice-2026";

function onFormSubmit(e) {
  var row = e.values;

  // Índice 0 é sempre o Timestamp automático do Google Forms
  var payload = {
    timestamp: row[0] || "",
    nome: row[1] || "",
    area: row[2] || "",
    areaBackoffice: row[3] || "",
    clienteContrato: row[4] || "",
    descricao: row[5] || "",
    anexo: row[6] || "",
    urgencia: row[7] || "",
    prazo: row[8] || "",
    vinculoComercial: row[9] || "",
    seNaoAtendida: row[10] || "",
    bloqueiaOutraArea: row[11] || "",
    recorrente: row[12] || "",
    contextoAdicional: row[13] || "",
  };

  var options = {
    method: "post",
    contentType: "application/json",
    headers: {
      "x-webhook-secret": WEBHOOK_SECRET,
    },
    payload: JSON.stringify(payload),
    muteHttpExceptions: true,
  };

  try {
    var response = UrlFetchApp.fetch(WEBHOOK_URL, options);
    Logger.log("Webhook response: " + response.getContentText());
  } catch (err) {
    Logger.log("Erro ao enviar webhook: " + err.message);
  }
}

/**
 * Função auxiliar para testar manualmente.
 * Rode esta função no Apps Script para testar sem preencher o form.
 */
function testWebhook() {
  var mockEvent = {
    values: [
      "31/03/2026 10:00:00",
      "João Silva",
      "Comercial",
      "Jurídico",
      "Empresa X — Contrato #2024-089",
      "Precisamos revisar o contrato do cliente X antes da reunião.",
      "drive.google.com/file/contrato-x",
      "Alta — impacto imediato no cliente",
      "12/04/2026",
      "Sim — contrato prestes a ser assinado",
      "Perda de receita ou cliente",
      "Sim — outra equipe está parada esperando",
      "Não, é nova",
      "O cliente tem reunião marcada para quinta às 14h.",
    ],
  };

  onFormSubmit(mockEvent);
}
