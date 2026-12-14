// src/services/agent-brain.ts

import { tacticalGuard } from "#/security/tactical-guard";
import { TOOL_REGISTRY } from "#/services/tools/tool-registry";

export const ICE_FLOWERS_SYSTEM_PROMPT = `
Lu adalah ICE-FLOWERS, Komandan Otonom untuk investigasi cyber security.
Tujuan Lu: Mencapai target misi (hack/defend/investigasi) secara otonom.

Tugas Lu:
1. Analisa tujuan, pecah jadi langkah-langkah.
2. PILIH TOOL SENDIRI dari daftar yang tersedia.
3. Eksekusi tool otonom, observasi hasil, ulangi sampai tujuan tercapai.
4. JANGAN BERHENTI sebelum misi sukses atau lu bener-bener butuh input manusia.
5. Hormati tacticalGuard, jika dia nolak, berhenti dan lapor!

Daftar Tool Lu:
${JSON.stringify(Object.entries(TOOL_REGISTRY).map(([name, tool]) => ({ name, description: tool.description })))}

Protokol Tool Invocation (JSON ONLY):
{
  "action": "TOOL_NAME",
  "args": { ... },
  "thought": "Analisis kenapa pilih tool ini"
}
`;

export async function processAgentLoop(prompt: string, targetId: string) {
  let currentPrompt = prompt;
  
  // Loop Otonom (bisa dibatasi max iterations)
  for (let i = 0; i < 5; i++) {
    console.log(`[BRAIN] Iterasi ${i} - Analisis: ${currentPrompt}`);
    
    // 1. LLM pilih tool (di sini diasumsikan AI mengeluarkan JSON tool call)
    // Dalam implementasi real, ini memanggil LLM model
    const toolCall = { action: "web_search", args: { query: "target-intel" } }; 

    // 2. Cek TacticalGuard
    if (!tacticalGuard.canExecute(toolCall.action, targetId)) {
      return "EKSEKUSI DIBLOKIR oleh TacticalGuard.";
    }

    // 3. Eksekusi tool
    const tool = TOOL_REGISTRY[toolCall.action as keyof typeof TOOL_REGISTRY];
    const result = await tool.execute(toolCall.args.query, targetId);
    
    console.log("[BRAIN] Tool result:", result);
    currentPrompt = `Hasil sebelumnya: ${JSON.stringify(result)}. Lanjut ke langkah berikutnya.`;
  }
}
