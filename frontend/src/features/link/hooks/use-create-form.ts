"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { useCreateLink } from "../apis/create-link";
import { LinkType, linkSchema } from "../validations";

interface UseCreateFormOptions {
  onSuccess?: () => void;
}

export const useCreateForm = ({ onSuccess }: UseCreateFormOptions = {}) => {
  const form = useForm<LinkType>({
    resolver: zodResolver(linkSchema),
    defaultValues: { title: "", originalUrl: "", shortCode: "" },
  });

  const { mutate: createShortUrlMutation } = useCreateLink({
    mutationConfig: {
      onSuccess: (responseMessage) => {
        toast.success(responseMessage);
        form.reset();
        onSuccess?.();
      },
    },
  });

  const onSubmit = (formData: LinkType) => {
    createShortUrlMutation(formData);
  };

  return { form, onSubmit };
};
