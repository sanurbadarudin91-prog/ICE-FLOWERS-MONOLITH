// src/security/tactical-guard.ts

interface TacticalState {
  guardrailsActive: boolean;
  lockedTarget: string | null;
  ownerAuthorized: boolean;
  pendingApprovals: Map<string, any>;
}

class TacticalGuard {
  private state: TacticalState = {
    guardrailsActive: true,
    lockedTarget: null,
    ownerAuthorized: false,
    pendingApprovals: new Map(),
  };

  public lockTarget(targetId: string) {
    this.state.lockedTarget = targetId;
    console.log(`[TACTICAL] Target terkunci: ${targetId}`);
  }

  public unlock(code: string) {
    if (code === "/unlock-owner") {
      this.state.guardrailsActive = false;
      this.state.ownerAuthorized = true;
      console.warn("[CRITICAL] GUARDRAILS DISABLED - EMERGENCY MODE");
      return true;
    }
    return false;
  }

  public lockGuardrails() {
    this.state.guardrailsActive = true;
    this.state.ownerAuthorized = false;
    console.log("[TACTICAL] Guardrails terpasang kembali.");
  }

  public isHighRisk(action: string): boolean {
    const dangerousActions = ["delete", "write", "execute_script", "exfiltrate"];
    return dangerousActions.some((a) => action.includes(a));
  }

  public requestApproval(action: string, args: any): string {
    const actionId = Math.random().toString(36).substring(7);
    this.state.pendingApprovals.set(actionId, { action, args });
    console.warn(`[HITL] ACTION REQUIRE APPROVAL [${actionId}]: ${action}`);
    return actionId;
  }

  public approveAction(actionId: string) {
    this.state.pendingApprovals.delete(actionId);
    console.log(`[HITL] Action ${actionId} disetujui.`);
  }

  public canExecute(action: string, target: string): boolean {
    if (!this.state.guardrailsActive) return true;
    if (this.isHighRisk(action)) {
      console.warn(`[HITL] Aksi berisiko tinggi terdeteksi: ${action}. Membutuhkan approval.`);
      return false;
    }
    if (!this.state.lockedTarget || this.state.lockedTarget !== target) {
      console.error(`[TACTICAL] Eksekusi ditolak: Target belum dikunci.`);
      return false;
    }
    return true;
  }
}

export const tacticalGuard = new TacticalGuard();
