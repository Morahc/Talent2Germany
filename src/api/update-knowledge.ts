import { z } from "zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { getAllKnowledgeQueryOptions } from "./get-all-knowledge";
import { API_URL } from "@/server/api";

export const updateKnowledgeInputSchema = z.object({
  title: z.string().optional(),
  description: z.string().optional(),
});

export type UpdateKnowledgeInput = z.TypeOf<typeof updateKnowledgeInputSchema>;

export const updateKnowledgeApi = async ({ id, payload }: { id: string, payload: UpdateKnowledgeInput }) => {
  await fetch(`${API_URL}/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ...payload,
      updatedAt: new Date().toISOString(),
    }),
  });
};


export const useUpdateKnowledge = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }: { id: string, payload: UpdateKnowledgeInput }) => updateKnowledgeApi({ id, payload }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: getAllKnowledgeQueryOptions(1).queryKey });
    },
  });
};