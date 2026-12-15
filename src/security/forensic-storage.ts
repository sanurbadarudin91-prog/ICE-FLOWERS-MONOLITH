// src/security/forensic-storage.ts
import fs from 'fs/promises';
import path from 'path';
import os from 'os';

// Ephemeral storage path (di RAM)
const FORENSIC_PATH = path.join(os.tmpdir(), 'ice-flowers-forensics');

export class EphemeralStorage {
  constructor() {
    this.init();
  }

  private async init() {
    try {
      await fs.mkdir(FORENSIC_PATH, { recursive: true });
      console.log(`[STORAGE] Ephemeral forensic storage initialized at: ${FORENSIC_PATH}`);
    } catch (e) {
      console.error("[STORAGE] Gagal init ephemeral storage:", e);
    }
  }

  public async storeEvidence(filename: string, data: string) {
    const filePath = path.join(FORENSIC_PATH, filename);
    await fs.writeFile(filePath, data);
    console.log(`[STORAGE] Bukti disimpan di RAM (Ephemeral): ${filename}`);
  }
}

export const forensicStorage = new EphemeralStorage();
