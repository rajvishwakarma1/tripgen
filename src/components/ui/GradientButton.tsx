'use client';

import { Box, Button } from '@chakra-ui/react';

interface GradientButtonProps {
    children: React.ReactNode;
    onClick?: () => void;
    w?: string;
    [key: string]: unknown;
}

export default function GradientButton({ children, onClick, ...props }: GradientButtonProps) {
    return (
        <Box
            as="button"
            onClick={onClick}
            position="relative"
            bg="linear-gradient(135deg, #7c3aed 0%, #3b82f6 100%)"
            color="white"
            borderRadius="full"
            fontWeight="600"
            px={8}
            py={4}
            overflow="hidden"
            display="flex"
            alignItems="center"
            justifyContent="center"
            _hover={{
                transform: 'scale(1.02)',
            }}
            transition="transform 0.2s"
            {...props}
        >
            {children}
        </Box>
    );
}
