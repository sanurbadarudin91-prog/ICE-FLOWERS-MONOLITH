// src/services/mcp-gateway.ts
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import { tacticalGuard } from "#/security/tactical-guard";

export class MCPGateway {
  private clients: Client[] = [];
  private allTools: any[] = [];

  // Register otomatis semua MCP Server yang lu taruh di config
  public async loadServers(configs: { command: string, args: string[] }[]) {
    for (const config of configs) {
      const transport = new StdioClientTransport({ command: config.command, args: config.args });
      const client = new Client({ name: "gateway-client", version: "1.0" }, { capabilities: {} });
      await client.connect(transport);
      
      // Auto-Discovery: AI lu nanya ke server: "Lu punya tool apa aja?"
      const tools = await client.listTools();
      this.allTools.push(...tools.tools);
      this.clients.push(client);
    }
    console.log(`[GATEWAY] Terhubung ke ${this.clients.length} MCP Servers. Total Tools: ${this.allTools.length}`);
  }

  // Gateway nge-check ke TacticalGuard SEBELUM nerusin perintah
  public async executeTool(toolName: string, args: any, targetId: string) {
    if (!tacticalGuard.canExecute(toolName, targetId)) {
        throw new Error(`[GATEWAY] Eksekusi tool ${toolName} ditolak oleh TacticalGuard!`);
    }

    // AI lu manggil tool lewat gateway
    for (const client of this.clients) {
      const result = await client.callTool({ name: toolName, arguments: args });
      return result;
    }
  }

  public getAvailableTools() { return this.allTools; }
}

export const mcpGateway = new MCPGateway();
