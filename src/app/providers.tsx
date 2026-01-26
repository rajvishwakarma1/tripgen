'use client';

import { ChakraProvider, createSystem, defaultConfig, defineConfig } from '@chakra-ui/react';
import { ThemeProvider } from 'next-themes';
import { AuthProvider } from '@/context/AuthContext';

const config = defineConfig({
    theme: {
        tokens: {
            colors: {
                brand: {
                    bg: { value: '#0a0f1f' },
                    card: { value: 'rgba(255, 255, 255, 0.05)' },
                    cardBorder: { value: 'rgba(255, 255, 255, 0.1)' },
                    primary: { value: '#7c3aed' },
                    secondary: { value: '#3b82f6' },
                    accent: { value: '#ec4899' },
                    text: { value: '#ffffff' },
                    textMuted: { value: 'rgba(255, 255, 255, 0.7)' },
                },
            },
        },
    },
});

const system = createSystem(defaultConfig, config);

export function Providers({ children }: { children: React.ReactNode }) {
    return (
        <ThemeProvider attribute="class" defaultTheme="dark" disableTransitionOnChange>
            <AuthProvider>
                <ChakraProvider value={system}>
                    {children}
                </ChakraProvider>
            </AuthProvider>
        </ThemeProvider>
    );
}
