// src/services/tools/tool-registry.ts
import { webSearchTool } from "./search";
import { securityScanTool } from "./security-scanner";

// Manifest semua tool yang tersedia
export const TOOL_REGISTRY = {
  web_search: {
    description: "Cari info real-time di internet untuk kebutuhan investigasi.",
    execute: webSearchTool,
  },
  security_scan: {
    description: "Memindai file atau link untuk deteksi malware/phishing.",
    execute: securityScanTool,
  },
  // Nanti tambah tool hacking lain di sini, AI otomatis tau cara makenya
};
