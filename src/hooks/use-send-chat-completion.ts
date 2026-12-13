import { useCallback } from "react";
import { CHAT_COMPLETIONS_ENDPOINT } from "#/constants/api-config";

export function useSendChatCompletion() {
  const send = useCallback(
    async (
      messageEvent: any,
      onChunk: (chunk: string) => void,
    ): Promise<void> => {
      try {
        const prompt = messageEvent.args.content;
        const response = await fetch(CHAT_COMPLETIONS_ENDPOINT, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            model: "SNRB-VANGUARD-7B",
            messages: [{ role: "user", content: prompt }],
            stream: true,
          }),
        });

        if (!response.ok) {
          throw new Error(`Failed to send message: ${response.statusText}`);
        }

        const reader = response.body?.getReader();
        const decoder = new TextDecoder();

        if (reader) {
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;

            const chunk = decoder.decode(value, { stream: true });
            
            // Handle SSE format: data: {...}
            const lines = chunk.split("\n");
            for (const line of lines) {
              if (line.startsWith("data: ")) {
                const data = line.slice(6);
                if (data === "[DONE]") continue;
                try {
                  const json = JSON.parse(data);
                  const content = json.choices[0]?.delta?.content || "";
                  if (content) onChunk(content);
                } catch (e) {
                  // Ignore JSON parse errors for incomplete chunks
                }
              }
            }
          }
        }
      } catch (error) {
        console.error("Error in chat streaming:", error);
        throw error;
      }
    },
    [],
  );

  return { send };
}
