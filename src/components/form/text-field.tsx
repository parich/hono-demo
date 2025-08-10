"use client";

import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";

interface TextFieldProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  control: any; // type ของ react-hook-form control
  name: string;
  label: string;
  autoComplete?: string;
  type?: string;
  placeholder?: string;
}

export function TextField({
  control,
  name,
  label,
  autoComplete,
  type = "text",
  placeholder,
}: TextFieldProps) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel>{label}</FormLabel>
          <FormControl>
            <Input
              type={type}
              placeholder={placeholder}
              {...field}
              autoComplete={autoComplete}
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
