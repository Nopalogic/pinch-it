import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { authClient } from "@/lib/auth-client";

import { SignInType, signInSchema } from "../validations/sign-in";

export const useSignInForm = () => {
  const form = useForm<SignInType>({
    resolver: zodResolver(signInSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = async (signInData: SignInType) => {
    try {
      const { error, data: authResponse } = await authClient.signIn.email({
        email: signInData.email,
        password: signInData.password,
      });
      if (error?.status) {
        toast.error("Sign in failed", {
          description: "The email or password you entered is incorrect.",
        });
        return;
      }
      if (authResponse?.token) {
        toast.success(`Welcome back, ${authResponse.user.name.split(" ")[0]}`, {
          description: "It's good to see you again.",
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
