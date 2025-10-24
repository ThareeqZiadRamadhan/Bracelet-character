import * as React from "react";
import { Slot } from '@radix-ui/react-slot';

// Impor logika dan tipe dari file baru
import { buttonVariants, type ButtonVariantProps } from "./button-variants";
import { cn } from "./utils";

// Definisikan props untuk komponen Button
export interface ButtonProps
  extends React.ComponentProps<"button">,
    ButtonVariantProps {
  asChild?: boolean;
}

// Komponen Button
function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}


export { Button };