'use client';

import { Box } from '@chakra-ui/react';
import BottomNav from './BottomNav';

interface AppShellProps {
    children: React.ReactNode;
}

export default function AppShell({ children }: AppShellProps) {
    return (
        <Box
            minH="100vh"
            bg="#0a0f1f"
            position="relative"
            pb="80px" // Space for bottom nav
        >
            {children}
            <BottomNav />
        </Box>
    );
}
