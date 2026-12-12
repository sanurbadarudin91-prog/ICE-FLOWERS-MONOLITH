export const apiClient = {
  chatCompletions: async (messages: any[], target: string = 'default') => {
    const backendUrl = process.env.ICE_FLOWERS_BACKEND_URL || 'http://localhost:8000';
    const response = await fetch(`${backendUrl}/v1/chat/completions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        messages,
        model: 'snrb-vanguard-7b',
        target,
      }),
    });
    return response.json();
  },
};
