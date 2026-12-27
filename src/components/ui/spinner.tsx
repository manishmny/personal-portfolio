import { LoaderCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export function Spinner({
  className,
  size = 17,
  ...props
}: React.ComponentProps<"svg"> & { size?: number }) {
  return (
    <LoaderCircle
      aria-hidden="true"
      size={size}
      className={cn("spinner", className)}
      {...props}
    />
  );
}
