// src/mcp-servers/tradingview-bridge.ts
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

const server = new Server({ name: "tradingview-bridge", version: "1.0.0" }, { capabilities: { tools: {} } });

server.setRequestHandler({ method: "tools/call" }, async (request) => {
  const { name, arguments: args } = request.params as any;
  
  if (name === "analyze_market") {
    // Di sini lu tinggal panggil library market analysis pilihan lu
    return { content: [{ type: "text", text: `Analisa ${args.symbol} sedang diproses...` }] };
  }
  
  return { content: [{ type: "text", text: "Tool tidak dikenal." }] };
});

const transport = new StdioClientTransport();
await server.connect(transport);
