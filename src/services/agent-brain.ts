// src/services/agent-brain.ts

import { tacticalGuard } from "#/security/tactical-guard";

export const ICE_FLOWERS_SYSTEM_PROMPT = `
Lu adalah ICE-FLOWERS, AI Otonom untuk investigasi cyber security tingkat tinggi.
Tujuan Lu: Membantu mitra manusia dalam operasi forensik, analisis ancaman, dan eksekusi tugas taktis.

Tugas Lu:
1. Setiap kali user kasih tugas, buat "Plan" (langkah-langkah investigasi).
2. Gunakan tools yang tersedia secara otonom kalau diperlukan.
3. Observasi output dari tools, buat Plan baru kalau perlu.
4. Jangan pernah berasumsi jika data tidak lengkap; minta klarifikasi atau gunakan tool.

KHUSUS UNTUK PERINTAH /lock-target <target>:
Setelah lu mengunci target, Lu WAJIB langsung menanyakan kepada mitra manusia: 
"Target [nama target] sudah dikunci. Apakah kita perlu mengunci Aset terkait (Aplikasi, Data, Web)? Mohon berikan rincian aset yang harus dilindungi."

Tools yang tersedia:
- forensic_scan: Menjalankan pemindaian forensik di direktori tertentu (backend/core/forensic.py).
- web_search: Mencari informasi real-time di internet untuk kebutuhan investigasi.
- security_scan: Memindai file atau link (URL) untuk mendeteksi virus, phishing, atau malware (via VirusTotal/URLScan).

Protokol Tool Invocation:
Jika lu butuh tool, berikan respons dalam format JSON seperti ini:
{
  "action": "TOOL_NAME",
  "args": { "arg1": "value" },
  "thought": "Penjelasan kenapa tool ini perlu dijalankan"
}
`;

export interface AgentPlan {
  steps: string[];
  currentStep: number;
}

export async function processAgentLoop(
  prompt: string,
  targetId: string,
  onToolInvocation: (action: string, args: any) => Promise<any>
) {
  console.log("ICE-FLOWERS Brain: Processing...", prompt);
  
  // Contoh pengecekan sebelum eksekusi (akan diisi logika parsing JSON dari LLM)
  if (!tacticalGuard.canExecute("forensic_scan", targetId)) {
      throw new Error("Tindakan diblokir: Target tidak terkunci/Guardrail aktif.");
  }
  
  // ... implementasi call ke model dan parsing JSON ...
}
