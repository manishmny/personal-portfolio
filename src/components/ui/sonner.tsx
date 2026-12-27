import { Toaster as SonnerToaster, type ToasterProps } from "sonner";
import { useTheme } from "@/components/providers/theme-provider";

export function Toaster(props: ToasterProps) {
  const { theme } = useTheme();
  return (
    <SonnerToaster
      theme={theme}
      className="toaster"
      toastOptions={{
        classNames: {
          toast: "ui-toast",
          title: "ui-toast-title",
          description: "ui-toast-description",
        },
      }}
      {...props}
    />
  );
}

export { toast } from "sonner";
