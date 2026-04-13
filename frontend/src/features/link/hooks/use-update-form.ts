'use client'

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { useUpdateLink } from "../apis/update-link";
import { Link } from "../types";
import { LinkType, linkSchema } from "../validations";

interface UseUpdateFormOptions {
  data: Omit<Link, "clicks" | "createdAt">;
  onSuccess?: () => void;
}

export const useUpdateForm = ({
  data: linkData,
  onSuccess,
}: UseUpdateFormOptions) => {
  const form = useForm<LinkType>({
    resolver: zodResolver(linkSchema),
    defaultValues: {
      title: linkData.title ?? "",
      originalUrl: linkData.originalUrl ?? "",
      shortCode: linkData.shortCode ?? "",
    },
  });

  const { mutate: updateLinkMutation } = useUpdateLink({
    mutationConfig: {
      onSuccess: (data) => {
        toast.success(data);
        form.reset();
        onSuccess?.();
      },
    },
  });

  const onSubmit = (data: LinkType) => {
    updateLinkMutation({ id: linkData.id, ...data });
  };

  return { form, onSubmit };
};
