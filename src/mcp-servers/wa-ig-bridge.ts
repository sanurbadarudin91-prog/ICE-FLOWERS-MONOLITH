// src/mcp-servers/wa-ig-bridge.ts
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import axios from 'axios';

// Bridge ini bertindak sebagai kurir pesan untuk WhatsApp & Instagram
const server = new Server(
  { name: "wa-ig-bridge", version: "1.0.0" }, 
  { capabilities: { tools: {} } }
);

// Helper buat ngirim pesan ke WhatsApp
async function sendWhatsApp(recipient: string, message: string) {
  const url = `https://graph.facebook.com/v19.0/${process.env.WA_PHONE_ID}/messages`;
  return await axios.post(url, {
    messaging_product: "whatsapp",
    to: recipient,
    text: { body: message }
  }, { headers: { Authorization: `Bearer ${process.env.WA_ACCESS_TOKEN}` } });
}

// Helper buat ngirim pesan ke Instagram
async function sendInstagram(recipient: string, message: string) {
  const url = `https://graph.facebook.com/v19.0/me/messages`;
  return await axios.post(url, {
    recipient: { id: recipient },
    message: { text: message }
  }, { headers: { Authorization: `Bearer ${process.env.IG_ACCESS_TOKEN}` } });
}

server.setRequestHandler({ method: "tools/call" }, async (request) => {
  const { name, arguments: args } = request.params as any;
  const { platform, recipient, message } = args;

  console.error(`[BRIDGE] Mengirim pesan via ${platform} ke ${recipient}: ${message}`);
  
  try {
    if (name === "send_message") {
      if (platform === "WA") await sendWhatsApp(recipient, message);
      if (platform === "IG") await sendInstagram(recipient, message);
      
      return { content: [{ type: "text", text: `Laporan berhasil dikirim ke ${platform} (${recipient}).` }] };
    }
    return { content: [{ type: "text", text: "Tool tidak dikenal." }] };
  } catch (error: any) {
    console.error(`[BRIDGE ERROR] Gagal kirim pesan: ${error.message}`);
    return { content: [{ type: "text", text: `Gagal kirim pesan: ${error.message}` }] };
  }
});

const transport = new StdioClientTransport();
await server.connect(transport);
