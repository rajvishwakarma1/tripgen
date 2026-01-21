'use client';

import { Box, BoxProps } from '@chakra-ui/react';

interface GlassCardProps extends BoxProps {
    children: React.ReactNode;
}

export default function GlassCard({ children, ...props }: GlassCardProps) {
    return (
        <Box
            bg="rgba(255, 255, 255, 0.02)"
            backdropFilter="blur(20px)"
            border="1px solid rgba(255, 255, 255, 0.05)"
            borderRadius="2xl"
            p={5}
            {...props}
        >
            {children}
        </Box>
    );
}
