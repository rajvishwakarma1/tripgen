'use client';

import { Box, BoxProps } from '@chakra-ui/react';

interface GlassCardProps extends BoxProps {
    children: React.ReactNode;
}

export default function GlassCard({ children, ...props }: GlassCardProps) {
    return (
        <Box
            bg="rgba(255, 255, 255, 0.05)"
            backdropFilter="blur(16px)"
            border="1px solid"
            borderColor="rgba(255, 255, 255, 0.1)"
            borderRadius="2xl"
            p={6}
            {...props}
        >
            {children}
        </Box>
    );
}
