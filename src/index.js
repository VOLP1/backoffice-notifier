require("dotenv").config();
const express = require("express");
const { notifyAll } = require("./whatsapp");
const { formatMessage } = require("./formatMessage");

const app = express();
app.use(express.json());

const WEBHOOK_SECRET = process.env.WEBHOOK_SECRET;

// Health check
app.get("/", (_req, res) => {
  res.json({ status: "ok", service: "backoffice-notifier" });
});

// Webhook que recebe dados do Google Apps Script
app.post("/webhook/form-submission", async (req, res) => {
  // Validar chave secreta
  const secret = req.headers["x-webhook-secret"];
  if (WEBHOOK_SECRET && secret !== WEBHOOK_SECRET) {
    console.warn("Webhook recebido com chave inválida");
    return res.status(401).json({ error: "Unauthorized" });
  }

  const data = req.body;
  console.log("Nova submissão recebida:", JSON.stringify(data, null, 2));

  try {
    const message = formatMessage(data);
    await notifyAll(message);
    console.log("Notificações enviadas com sucesso");
    res.json({ success: true });
  } catch (err) {
    console.error("Erro ao processar notificação:", err.message);
    res.status(500).json({ error: "Falha ao enviar notificações" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
