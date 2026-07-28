import { useEffect, useState } from "react";
import { policies } from "../data/policies";

const validIds = new Set(policies.map((policy) => policy.id));

const readHash = () => {
  const value = window.location.hash.replace(/^#/, "");
  return validIds.has(value) ? value : policies[0].id;
};

export function usePolicyHash() {
  const [policyId, setPolicyId] = useState(readHash);

  useEffect(() => {
    const onHashChange = () => setPolicyId(readHash());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const selectPolicy = (nextId: string) => {
    if (!validIds.has(nextId)) return;
    setPolicyId(nextId);
    const nextUrl = `${window.location.pathname}${window.location.search}#${nextId}`;
    window.history.replaceState(null, "", nextUrl);
  };

  return { policyId, selectPolicy };
}
