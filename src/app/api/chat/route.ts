import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const body = await req.json();
  const { roomId, messages, target } = body;

  // --- GOVERNANCE LAYER (Simulated Security Check) ---
  // Di sini nanti eBPF atau custom policy lu bekerja.
  // Sekarang kita pastikan request diteruskan dengan aman.
  
  const backendUrl = process.env.ICE_FLOWERS_BACKEND_URL;
  if (!backendUrl) {
    return NextResponse.json({ error: 'Backend URL not configured' }, { status: 500 });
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
