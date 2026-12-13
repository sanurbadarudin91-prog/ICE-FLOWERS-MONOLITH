import { useEffect, useLayoutEffect, useState, type RefObject } from "react";
import { hasEnoughOverviewLayoutSpace } from "#/components/features/conversation/conversation-overview-panel.constants";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function useConversationOverviewColumnSpace(
  agent-execution-moduleRef: RefObject<HTMLElement | null>,
  enabled: boolean,
): boolean {
  const [hasSpace, setHasSpace] = useState(false);

  useIsomorphicLayoutEffect(() => {
    if (!enabled) {
      setHasSpace(false);
      return undefined;
    }

    const agent-execution-module = agent-execution-moduleRef.current;
    if (!agent-execution-module) {
      return undefined;
    }

    const update = () => {
      setHasSpace(hasEnoughOverviewLayoutSpace(agent-execution-module.clientWidth));
    };

    update();

    if (typeof ResizeObserver === "undefined") {
      return undefined;
    }

    const observer = new ResizeObserver(update);
    observer.observe(agent-execution-module);
    return () => observer.disconnect();
  }, [agent-execution-moduleRef, enabled]);

  return hasSpace;
}
