// src/security/tactical-guard.ts

interface TacticalState {
  guardrailsActive: boolean;
  lockedTarget: string | null;
  ownerAuthorized: boolean;
}

class TacticalGuard {
  private state: TacticalState = {
    guardrailsActive: true,
    lockedTarget: null,
    ownerAuthorized: false,
  };

  // Kunci Target agar AI tidak melebar (Blast Radius Management)
  public lockTarget(targetId: string) {
    this.state.lockedTarget = targetId;
    console.log(`[TACTICAL] Target terkunci: ${targetId}`);
  }

  // Buka guardrails (Hanya untuk owner yang terotorisasi)
  public unlock(code: string) {
    if (code === "/unlock-owner") {
      this.state.guardrailsActive = false;
      this.state.ownerAuthorized = true;
      console.warn("[CRITICAL] GUARDRAILS DISABLED - EMERGENCY MODE");
      return true;
    }
    return false;
  }

  // Pasang kembali guardrails
  public lockGuardrails() {
    this.state.guardrailsActive = true;
    this.state.ownerAuthorized = false;
    console.log("[TACTICAL] Guardrails terpasang kembali.");
  }

  // Cek apakah aksi dibolehkan
  public canExecute(action: string, target: string): boolean {
    if (!this.state.guardrailsActive) return true; // Mode darurat
    
    // Harus ada target yang terkunci dan target sesuai
    if (!this.state.lockedTarget || this.state.lockedTarget !== target) {
      console.error(`[TACTICAL] Eksekusi ditolak: Target belum dikunci atau target tidak sesuai.`);
      return false;
    }
    return true;
  }
}

export const tacticalGuard = new TacticalGuard();
