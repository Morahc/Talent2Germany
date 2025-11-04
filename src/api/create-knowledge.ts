import { z } from "zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { getAllKnowledgeQueryOptions } from "./get-all-knowledge";
import { API_URL } from "@/server/api";

export const createKnowledgeInputSchema = z.object({
  title: z.string().min(1, {
    message: "Your item needs a title",
  }),
  description: z.string().min(1, {
    message: "Your item needs a description",
  }),
  image: z.string().optional(),
});

export type CreateKnowledgeInput = z.TypeOf<typeof createKnowledgeInputSchema>;

export const createKnowledgeApi = async (payload: CreateKnowledgeInput) => {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ...payload,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }),
  });
  return res.json();
};


export const useCreateKnowledge = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateKnowledgeInput) => createKnowledgeApi(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: getAllKnowledgeQueryOptions(1).queryKey });
    },
  });
};