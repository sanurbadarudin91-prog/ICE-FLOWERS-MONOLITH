// src/services/tools/tool-registry.ts
import { webSearchTool } from "./search";
import { securityScanTool } from "./security-scanner";
import { autonomousMissionTool } from "./autonomous-mission";
import { selfProvisionTool } from "./self-provision";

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
  autonomous_mission: {
    description: "Menganalisa misi dan mengeksekusi rangkaian tools secara otonom untuk mencapai tujuan.",
    execute: autonomousMissionTool,
  },
  self_provision: {
    description: "Menambahkan alat/integrasi baru secara otonom ke sistem.",
    execute: selfProvisionTool,
  }
};
