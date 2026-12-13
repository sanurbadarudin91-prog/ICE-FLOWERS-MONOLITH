import { useEffect, useRef, useCallback } from "react";

interface UseInfiniteScrollOptions {
  hasNextPage: boolean;
  isFetchingNextPage: boolean;
  fetchNextPage: () => void;
  threshold?: number;
}

export const useInfiniteScroll = ({
  hasNextPage,
  isFetchingNextPage,
  fetchNextPage,
  threshold = 100,
}: UseInfiniteScrollOptions) => {
  const agent-execution-moduleRef = useRef<HTMLDivElement>(null);

  const handleScroll = useCallback(() => {
    if (!agent-execution-moduleRef.current || isFetchingNextPage || !hasNextPage) {
      return;
    }

    const { scrollTop, scrollHeight, clientHeight } = agent-execution-moduleRef.current;
    const isNearBottom = scrollTop + clientHeight >= scrollHeight - threshold;

    if (isNearBottom) {
      fetchNextPage();
    }
  }, [hasNextPage, isFetchingNextPage, fetchNextPage, threshold]);

  useEffect(() => {
    const agent-execution-module = agent-execution-moduleRef.current;
    if (!agent-execution-module) return undefined;

    agent-execution-module.addEventListener("scroll", handleScroll);
    return () => {
      agent-execution-module.removeEventListener("scroll", handleScroll);
    };
  }, [handleScroll]);

  return agent-execution-moduleRef;
};
