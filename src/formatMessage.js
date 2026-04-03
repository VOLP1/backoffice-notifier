function formatMessage(data) {
  const now = new Date().toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" });

  const lines = [
    "🔔 *NOVA DEMANDA — BACKOFFICE SINGULAR*",
    "",
    "━━━━━━━━━━━━━━━━━━━━",
    "👤 *IDENTIFICAÇÃO*",
    "━━━━━━━━━━━━━━━━━━━━",
    `Nome: ${data.nome || "—"}`,
    `Área: ${data.area || "—"}`,
    "",
    "━━━━━━━━━━━━━━━━━━━━",
    "📋 *DEMANDA*",
    "━━━━━━━━━━━━━━━━━━━━",
    `Área do BackOffice: ${data.areaBackoffice || "—"}`,
    `Cliente / Contrato: ${data.clienteContrato || "—"}`,
    "",
    `📝 Descrição:`,
    `"${data.descricao || "—"}"`,
    "",
    `🔗 Anexo / Link: ${data.anexo || "Nenhum"}`,
    "",
    "━━━━━━━━━━━━━━━━━━━━",
    "⚡ *PRIORIZAÇÃO*",
    "━━━━━━━━━━━━━━━━━━━━",
    `Urgência: ${data.urgencia || "—"}`,
    `Prazo desejado: ${data.prazo || "—"}`,
    `Vínculo comercial: ${data.vinculoComercial || "—"}`,
    `Se não atendida: ${data.seNaoAtendida || "—"}`,
    `Bloqueia outra área: ${data.bloqueiaOutraArea || "—"}`,
    `É recorrente: ${data.recorrente || "—"}`,
    "",
    "━━━━━━━━━━━━━━━━━━━━",
    "💬 *CONTEXTO ADICIONAL*",
    "━━━━━━━━━━━━━━━━━━━━",
    `"${data.contextoAdicional || "Nenhum"}"`,
    "",
    `━━━━━━━━━━━━━━━━━━━━`,
    `🕐 Recebido em: ${data.timestamp || now}`,
    "━━━━━━━━━━━━━━━━━━━━",
  ];

  return lines.join("\n");
}

module.exports = { formatMessage };
