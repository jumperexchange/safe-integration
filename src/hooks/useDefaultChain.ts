import { useState, useEffect } from "react";

const parseChainId = (value: string | null): number | undefined => {
  if (!value) {
    return undefined;
  }

  const chainId = Number(value.trim());
  return Number.isSafeInteger(chainId) && chainId > 0 ? chainId : undefined;
};

export function useDefaultChain(
  searchParams: URLSearchParams
): number | undefined {
  const [defaultChain, setDefaultChain] = useState<number | undefined>(() =>
    parseChainId(searchParams.get("fromChain"))
  );

  useEffect(() => {
    setDefaultChain(parseChainId(searchParams.get("fromChain")));
  }, [searchParams]);

  return defaultChain;
}
