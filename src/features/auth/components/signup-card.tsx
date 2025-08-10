"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import Link from "next/link";
import { FaGithub } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { Separator } from "@/components/ui/separator";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

// shadcn form components
import { Form } from "@/components/ui/form";
import { SignUpData, signUpSchema } from "@/lib/validations/auth";
import { TextField } from "@/components/form/text-field";
import { useRegister } from "../api/use-register";

export default function SignUpCard() {
  const { mutate } = useRegister();

  const form = useForm<SignUpData>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });

  const onSubmit = (values: SignUpData) => {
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
        <CardTitle className="text-2xl">Sign Up to your account</CardTitle>
        <CardDescription>
          Enter your email below to create your account. By continuing, you
          agree to our
          <Link href="/privacy" className="text-blue-700">
            {" "}
            Privacy Policy
          </Link>{" "}
          and{" "}
          <Link href="/terms" className="text-blue-700">
            Terms of Service
          </Link>
        </CardDescription>
        <CardAction>
          <Button asChild variant="link">
            <Link href="/sign-in">Sign in</Link>
          </Button>
        </CardAction>
      </CardHeader>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent>
            <div className="flex flex-col gap-6">
              <TextField
                control={form.control}
                name="name"
                label="Name"
                type="text"
                autoComplete="given-name"
              />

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

          {/* Divider */}
          <div className="relative my-4 flex items-center justify-center overflow-hidden">
            <Separator className="flex-1" />
            <span className="px-2 text-sm text-muted-foreground">OR</span>
            <Separator className="flex-1" />
          </div>

          <CardFooter className="flex-col gap-2">
            <Button type="submit" className="w-full">
              Sign Up
            </Button>
            <Button variant="outline" className="w-full">
              <FcGoogle className="mr-2" />
              Sign up with Google
            </Button>
            <Button variant="outline" className="w-full">
              <FaGithub className="mr-2" />
              Sign up with Github
            </Button>
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
