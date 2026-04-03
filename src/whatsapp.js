const EVOLUTION_API_URL = process.env.EVOLUTION_API_URL;
const EVOLUTION_API_KEY = process.env.EVOLUTION_API_KEY;
const EVOLUTION_INSTANCE = process.env.EVOLUTION_INSTANCE;

async function sendWhatsApp(number, text) {
  const url = `${EVOLUTION_API_URL}/message/sendText/${EVOLUTION_INSTANCE}`;

  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      apikey: EVOLUTION_API_KEY,
    },
    body: JSON.stringify({ number, text }),
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Evolution API error (${res.status}): ${body}`);
  }

  return res.json();
}

async function notifyAll(message) {
  const targets = [process.env.WHATSAPP_SERGIO];

  const groupId = process.env.WHATSAPP_GROUP_ID;
  if (groupId) {
    targets.push(groupId);
  }

  const results = await Promise.allSettled(
    targets.map((number) => sendWhatsApp(number, message))
  );

  results.forEach((result, i) => {
    if (result.status === "rejected") {
      console.error(`Falha ao enviar para ${targets[i]}:`, result.reason.message);
    } else {
      console.log(`Enviado para ${targets[i]} com sucesso`);
    }
  });

  return results;
}

module.exports = { sendWhatsApp, notifyAll };
