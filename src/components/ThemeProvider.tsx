import { ThemeProvider as NextThemesProvider } from 'next-themes@0.4.6';
import { ReactNode, useEffect } from 'react';

export function ThemeProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    // Force dark theme
    document.documentElement.classList.add('dark');
  }, []);

  return (
    <NextThemesProvider attribute="class" defaultTheme="dark" forcedTheme="dark">
      {children}
    </NextThemesProvider>
  );
}
