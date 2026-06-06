'use client';

import * as React from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signIn } from "next-auth/react";
import { toast } from "sonner";
import { loginSchema, LoginInput } from "@/schemas/auth";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = React.useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginInput) => {
    setIsLoading(true);
    try {
      const result = await signIn("credentials", {
        email: data.email,
        password: data.password,
        redirect: false,
      });

      if (result?.error) {
        toast.error("Invalid email or password");
      } else {
        toast.success("Welcome back!");
        router.push("/dashboard");
        router.refresh();
      }
    } catch (error) {
      console.error(error);
      toast.error("An unexpected error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-[70vh] items-center justify-center py-6 animate-in fade-in duration-500">
      <Card className="w-full max-w-sm border-border bg-card">
        <CardHeader className="space-y-2 text-center pb-4">
          <div className="flex justify-center mb-1">
            <span className="h-4 w-4 bg-foreground inline-block" />
          </div>
          <CardTitle className="text-lg font-bold uppercase tracking-tight">Access Dashboard</CardTitle>
          <CardDescription className="text-[10px] font-mono uppercase tracking-wider">
            Authorization Credentials Required
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit(onSubmit)}>
          <CardContent className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground font-bold">Email address</label>
              <Input
                type="email"
                placeholder="name@example.com"
                disabled={isLoading}
                {...register("email")}
                className="h-8 text-xs font-mono"
              />
              {errors.email && (
                <p className="text-[10px] text-destructive font-mono uppercase tracking-wider">{errors.email.message}</p>
              )}
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground font-bold">Password</label>
              <Input
                type="password"
                placeholder="••••••••"
                disabled={isLoading}
                {...register("password")}
                className="h-8 text-xs font-mono"
              />
              {errors.password && (
                <p className="text-[10px] text-destructive font-mono uppercase tracking-wider">{errors.password.message}</p>
              )}
            </div>
          </CardContent>
          <CardFooter className="flex flex-col space-y-4 pt-2">
            <Button className="w-full text-xs font-mono uppercase tracking-wider h-9" type="submit" disabled={isLoading}>
              {isLoading ? (
                <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />
              ) : (
                "Authenticate"
              )}
            </Button>
            <div className="text-center text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
              New user?{" "}
              <Link href="/auth/register" className="text-foreground font-bold underline decoration-foreground underline-offset-2">
                Register Space
              </Link>
            </div>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
