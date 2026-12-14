// src/services/tools/self-provision.ts
import fs from 'fs/promises';
import { mcpGateway } from "../mcp-gateway";

export async function selfProvisionTool(newToolConfig: { command: string, args: string[] }) {
  console.log("[PROVISION] AI sedang melakukan upgrade mandiri...");

  // 1. Edit config
  const config = JSON.parse(await fs.readFile("mcp-config.json", "utf-8"));
  config.servers.push(newToolConfig);
  await fs.writeFile("mcp-config.json", JSON.stringify(config, null, 2));

  // 2. Reload Gateway (Self-Registry)
  await mcpGateway.loadServers([newToolConfig]);

  return { status: "success", message: "Tool baru berhasil diintegrasikan otonom." };
}
