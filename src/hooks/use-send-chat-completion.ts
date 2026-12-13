import { useCallback } from "react";
import { CHAT_COMPLETIONS_ENDPOINT } from "#/constants/api-config";

export function useSendChatCompletion() {
  const send = useCallback(
    async (prompt: string): Promise<any> => {
      try {
        const response = await fetch(CHAT_COMPLETIONS_ENDPOINT, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            model: "SNRB-VANGUARD-7B",
            messages: [{ role: "user", content: prompt }],
          }),
        });

        if (!response.ok) {
          throw new Error(`Failed to send message: ${response.statusText}`);
        }

        return await response.json();
      } catch (error) {
        console.error("Error sending chat completion:", error);
        throw error;
      }
    },
    [],
  );

  return { send };
}
