import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { authClient } from "@/lib/auth-client";

import { SignUpType, signUpSchema } from "../validations/sign-up";

export const useSignUpForm = () => {
  const form = useForm<SignUpType>({
    resolver: zodResolver(signUpSchema),
    defaultValues: { name: "", email: "", password: "" },
  });

  const onSubmit = async (signUpData: SignUpType) => {
    try {
      const { error, data: authResponse } = await authClient.signUp.email({
        name: signUpData.name,
        email: signUpData.email,
        password: signUpData.password,
      });
      if (error?.status) {
        toast.error("Email already registered", {
          description: "It seems you already have an account. Please sign in.",
        });
        return;
      }
      if (authResponse?.token) {
        toast.success(`Hello, ${authResponse.user.name.split(" ")[0]}`, {
          description: "We're glad you're here.",
        });
      }
    } catch {
      toast.error("Oops.. Something went wrong.", {
        description: "Please try again in a few moments",
      });
    }
  };

  return { form, onSubmit };
};
