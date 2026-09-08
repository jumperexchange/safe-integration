import { useMemo } from "react";

interface AllowDenyLists {
  bridges?: {
    allow?: string[];
    deny?: string[];
  };
  exchanges?: {
    allow?: string[];
    deny?: string[];
  };
  chains?: {
    allow?: number[];
    deny?: number[];
  };
}

const parseChainIds = (value: string | null): number[] | undefined => {
  if (!value) {
    return undefined;
  }

  const chainIds = value
    .split(",")
    .map((entry) => Number(entry.trim()))
    .filter((chainId) => Number.isSafeInteger(chainId) && chainId > 0);

  return chainIds.length > 0 ? chainIds : undefined;
};

const parseNames = (value: string | null): string[] | undefined => {
  if (!value) {
    return undefined;
  }

  const names = value
    .split(",")
    .map((entry) => entry.trim())
    .filter((entry) => entry.length > 0);

  return names.length > 0 ? names : undefined;
};

export function useAllowDenyLists(
  searchParams: URLSearchParams
): AllowDenyLists {
  return useMemo(() => {
    const allowBridges = parseNames(searchParams.get("allowBridges"));
    const denyBridges = parseNames(searchParams.get("denyBridges"));
    const allowExchanges = parseNames(searchParams.get("allowExchanges"));
    const denyExchanges = parseNames(searchParams.get("denyExchanges"));
    const allowChains = parseChainIds(searchParams.get("allowChains"));
    const denyChains = parseChainIds(searchParams.get("denyChains"));

    const result: AllowDenyLists = {};

    if (allowBridges || denyBridges) {
      result.bridges = { allow: allowBridges, deny: denyBridges };
    }
    if (allowExchanges || denyExchanges) {
      result.exchanges = { allow: allowExchanges, deny: denyExchanges };
    }
    if (allowChains || denyChains) {
      result.chains = { allow: allowChains, deny: denyChains };
    }

    return result;
  }, [searchParams]);
}
