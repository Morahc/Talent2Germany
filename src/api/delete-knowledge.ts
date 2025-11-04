import { API_URL } from "@/server/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { getAllKnowledgeQueryOptions } from "./get-all-knowledge";

export const deleteKnowledgeApi = async (id: string) => {
  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
};


export const useDeleteKnowledge = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteKnowledgeApi(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: getAllKnowledgeQueryOptions().queryKey });
    },
  });
};