import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const body = await req.json();
  const { roomId, messages, target } = body;

  // --- GOVERNANCE LAYER (Real Policy Enforcement) ---
  // Inisiasi audit logging
  console.log(`[AUDIT] Room: ${roomId} | Action: ChatInitiated | Target: ${target}`);
  
  // 1. Policy Engine: Pastikan target ada dalam scope yang diizinkan (Governance)
  const allowedTargets = ['bank-xyz', 'internal-db', 'target-a'];
  if (!allowedTargets.includes(target)) {
    return NextResponse.json({ error: 'ILLEGAL_TARGET: Target unauthorized by Governance Layer' }, { status: 403 });
  }

  // 2. HITL: Cek apakah aksi ini sensitif (Offensive Ops)
  const isOffensive = messages[messages.length - 1].content.toLowerCase().includes('exploit');
  if (isOffensive) {
     // Di sini AI harus minta izin dulu di chat (Human-in-the-Loop)
     return NextResponse.json({ status: 'AWAITING_AUTHORIZATION', request_id: '...' });
  }

  // 3. Forward to Secure Backend
  const backendUrl = process.env.ICE_FLOWERS_BACKEND_URL;
  if (!backendUrl) {
    return NextResponse.json({ error: 'Backend unreachable' }, { status: 500 });
  }

  try {
    const response = await fetch(`${backendUrl}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ roomId, messages, target }),
    });

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('Proxy Error:', error);
    return NextResponse.json({ error: 'Backend unreachable' }, { status: 502 });
  }
}
