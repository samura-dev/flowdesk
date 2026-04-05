import { ThemeProvider as SdNextThemesProvider } from 'next-themes';
import type { PropsWithChildren } from 'react';

export function SdThemeProvider({ children }: PropsWithChildren) {
  return (
    <SdNextThemesProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={false}
      disableTransitionOnChange
    >
      {children}
    </SdNextThemesProvider>
  );
}
