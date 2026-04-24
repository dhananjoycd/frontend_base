"use client";

import * as React from "react";
import { Toaster } from "sonner";

import { providerConfig } from "@/config/providers";
import { ThemeProvider } from "@/components/shared/theme-provider";
import { QueryProvider } from "@/lib/query/query-provider";

export function AppProviders({
  children,
}: Readonly<{
  children: React.ReactNode;
}>): React.JSX.Element {
  return (
    <ThemeProvider
      attribute={providerConfig.theme.attribute}
      defaultTheme={providerConfig.theme.defaultTheme}
      enableSystem={providerConfig.theme.enableSystem}
      disableTransitionOnChange={providerConfig.theme.disableTransitionOnChange}
    >
      <QueryProvider>
        {children}
        <Toaster
          position={providerConfig.toaster.position}
          richColors={providerConfig.toaster.richColors}
          closeButton={providerConfig.toaster.closeButton}
          duration={providerConfig.toaster.duration}
        />
      </QueryProvider>
    </ThemeProvider>
  );
}
