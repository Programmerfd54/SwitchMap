"use client";

import { useTheme } from "next-themes";
import { Toaster as Sonner } from "sonner";

type ToasterProps = React.ComponentProps<typeof Sonner>;

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme();

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      className="toaster group"
      position="top-right"
      expand={true}
      visibleToasts={5}
      closeButton={true}
      toastOptions={{
        classNames: {
          toast:
            "group toast group-[.toaster]:border-0 group-[.toaster]:shadow-lg group-[.toaster]:rounded-lg",
          description: "group-[.toast]:opacity-90",
          actionButton:
            "group-[.toast]:bg-black/10 group-[.toast]:border group-[.toast]:border-black/20 hover:group-[.toast]:bg-black/20 dark:group-[.toast]:bg-white/10 dark:group-[.toast]:border-white/20 dark:hover:group-[.toast]:bg-white/20",
          cancelButton:
            "group-[.toast]:bg-black/5 hover:group-[.toast]:bg-black/10 dark:group-[.toast]:bg-white/5 dark:hover:group-[.toast]:bg-white/10",
          closeButton:
            "group-[.toast]:bg-black/10 group-[.toast]:text-current group-[.toast]:border group-[.toast]:border-black/20 hover:group-[.toast]:bg-black/20 dark:group-[.toast]:bg-white/10 dark:group-[.toast]:border-white/20 dark:hover:group-[.toast]:bg-white/20",

          // Success - ЗЕЛЁНЫЙ
          success:
            "group-[.toaster]:bg-emerald-500 group-[.toaster]:text-white dark:group-[.toaster]:bg-emerald-600 [&>svg]:text-white",

          // Error - КРАСНЫЙ
          error:
            "group-[.toaster]:bg-red-500 group-[.toaster]:text-white dark:group-[.toaster]:bg-red-600 [&>svg]:text-white",

          // Warning - ОРАНЖЕВЫЙ
          warning:
            "group-[.toaster]:bg-orange-500 group-[.toaster]:text-white dark:group-[.toaster]:bg-orange-600 [&>svg]:text-white",

          // Info - СИНИЙ
          info:
            "group-[.toaster]:bg-blue-500 group-[.toaster]:text-white dark:group-[.toaster]:bg-blue-600 [&>svg]:text-white",

          // Loading - СЕРЫЙ
          loading:
            "group-[.toaster]:bg-slate-600 group-[.toaster]:text-white dark:group-[.toaster]:bg-slate-700 [&>svg]:text-white [&>svg]:animate-spin",
        },
      }}
      {...props}
    />
  );
};

export { Toaster };