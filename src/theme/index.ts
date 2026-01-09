'use client';

import { extendTheme, type ThemeConfig } from '@chakra-ui/react';

const config: ThemeConfig = {
  initialColorMode: 'dark',
  useSystemColorMode: false,
};

const theme = extendTheme({
  config,
  styles: {
    global: {
      'html, body': {
        bg: '#0a0f1f',
        color: 'white',
        minHeight: '100vh',
      },
    },
  },
  colors: {
    brand: {
      bg: '#0a0f1f',
      card: 'rgba(255, 255, 255, 0.05)',
      cardBorder: 'rgba(255, 255, 255, 0.1)',
      primary: '#7c3aed',
      secondary: '#3b82f6',
      accent: '#ec4899',
      text: '#ffffff',
      textMuted: 'rgba(255, 255, 255, 0.7)',
      gradient: 'linear-gradient(135deg, #7c3aed 0%, #3b82f6 100%)',
    },
  },
  fonts: {
    heading: 'Inter, system-ui, sans-serif',
    body: 'Inter, system-ui, sans-serif',
  },
  components: {
    Button: {
      variants: {
        primary: {
          bg: 'brand.primary',
          color: 'white',
          borderRadius: 'full',
          fontWeight: '600',
          px: 8,
          py: 6,
          _hover: {
            bg: '#6d28d9',
            transform: 'scale(1.02)',
          },
          transition: 'all 0.2s',
        },
        glass: {
          bg: 'brand.card',
          color: 'white',
          borderRadius: 'xl',
          border: '1px solid',
          borderColor: 'brand.cardBorder',
          backdropFilter: 'blur(16px)',
          _hover: {
            bg: 'rgba(255, 255, 255, 0.1)',
          },
        },
        social: {
          bg: 'brand.card',
          color: 'white',
          borderRadius: 'full',
          border: '1px solid',
          borderColor: 'brand.cardBorder',
          backdropFilter: 'blur(16px)',
          display: 'flex',
          alignItems: 'center',
          gap: 2,
          px: 6,
          py: 3,
          _hover: {
            bg: 'rgba(255, 255, 255, 0.1)',
          },
        },
      },
    },
  },
});

export default theme;
