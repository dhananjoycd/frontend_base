"use client";

import { useId, useState } from "react";
import { Eye, EyeOff } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils/cn";

type PasswordInputProps = React.ComponentProps<typeof Input>;

export function PasswordInput({
  className,
  id,
  ...props
}: Readonly<PasswordInputProps>): React.JSX.Element {
  const generatedId = useId();
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative">
      <Input
        id={id ?? generatedId}
        type={visible ? "text" : "password"}
        className={cn("pr-12", className)}
        {...props}
      />
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="absolute right-1 top-1 h-9 w-9"
        onClick={() => setVisible((current) => !current)}
        aria-label={visible ? "Hide password" : "Show password"}
      >
        {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
      </Button>
    </div>
  );
}
