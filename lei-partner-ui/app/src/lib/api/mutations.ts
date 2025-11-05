import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ContactApi } from "./contact-us.api";
import { LeiApi } from "./lei.api";

export function usePostContact() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ContactApi.postContact,
    onSettled: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["contact"],
      });
    },
  });
}

export function useConfirmLei() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: LeiApi.confirmLei,
    onSettled: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["confim-lei"],
      });
    },
  });
}