"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";

import { Form } from "@/components/ui/form";
import { SignInData, signInSchema } from "@/lib/validations/auth";
import { TextField } from "@/components/form/text-field";
import Link from "next/link";
import { useLogin } from "../api/user-login";

export default function SignInCard() {
  const { mutate } = useLogin();
  const form = useForm<SignInData>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = (values: SignInData) => {
    mutate(
      { json: values },
      {
        onError: (error) => {
          console.error("Login error:", error);
        },
        onSuccess: (data) => {
          console.log("Login successful:", data);
        },
      }
    );
  };

  return (
    <Card className="w-full max-w-sm border-none shadow-2xl">
      <CardHeader>
        <CardTitle className="text-2xl">Signin</CardTitle>
        <CardDescription>
          Enter your email below to Signin to your account
        </CardDescription>
        <CardAction>
          <Button asChild variant="link">
            <Link href="/sign-up">Sign up</Link>
          </Button>
        </CardAction>
      </CardHeader>

      {/* ใช้ Form ของ shadcn */}
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent>
            <div className="flex flex-col gap-6">
              <TextField
                control={form.control}
                name="email"
                label="Email"
                type="email"
                placeholder="m@example.com"
                autoComplete="email"
              />

              <TextField
                control={form.control}
                name="password"
                label="Password"
                type="password"
                autoComplete="current-password"
              />
            </div>
          </CardContent>
          <div className="relative my-4 flex items-center justify-center overflow-hidden">
            <Separator />
            <div className="px-2 text-center bg-background text-sm">OR</div>
            <Separator />
          </div>

          <CardFooter className="flex-col gap-2">
            <Button type="submit" className="w-full">
              Login
            </Button>
            <Button variant="outline" className="w-full">
              <FcGoogle />
              Login with Google
            </Button>
            <Button variant="outline" className="w-full">
              <FaGithub />
              Login with Github
            </Button>
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
