import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";

import type { Knowledge } from "@/types";
import { API_URL } from "@/server/api";

export const getAllKnowledge = async (page = 1): Promise<{
  data: Knowledge[],
  pages: number;
  items: number;
  next: number | null;
  prev: null | number;
}> => {
  const res = await fetch(`${API_URL}?_page=${page}&_per_page=5&_sort=-updatedAt`);
  return res.json();
};

export const useSuspenseGetAllKnowledge = (page: number) => {
  return useSuspenseQuery(getAllKnowledgeQueryOptions(page));
};

export const getAllKnowledgeQueryOptions = (page: number) => {
  return queryOptions({
    queryFn: () => getAllKnowledge(page),
    queryKey: ["Knowledge"],
  });
};

