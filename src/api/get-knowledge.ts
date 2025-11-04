import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";

import type { Knowledge } from "@/types";
import { API_URL } from "@/server/api";

export const getKnowledge = async (id: string): Promise<Knowledge> => {
  const res = await fetch(`${API_URL}/${id}`);
  return res.json();
};

export const useSuspenseGetKnowledge = (id: string) => {
  return useSuspenseQuery(getKnowledgeQueryOptions(id));
};

export const getKnowledgeQueryOptions = (id: string) => {
  return queryOptions({
    queryFn: () => getKnowledge(id),
    queryKey: ["Knowledge", id],
  });
};

