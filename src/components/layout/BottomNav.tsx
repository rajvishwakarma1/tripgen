'use client';

import { Box, Flex, Text } from '@chakra-ui/react';
import { usePathname, useRouter } from 'next/navigation';
import { FiHome, FiPlay, FiBookmark } from 'react-icons/fi';

const navItems = [
    { id: 'home', label: 'Home', path: '/', icon: FiHome },
    { id: 'videos', label: 'Videos', path: '/trending', icon: FiPlay },
    { id: 'bucketlist', label: 'Bucketlist', path: '/bucketlist', icon: FiBookmark },
];

export default function BottomNav() {
    const pathname = usePathname();
    const router = useRouter();

    // Hide on chat page
    if (pathname === '/chat') return null;

    return (
        <Box
            position="fixed"
            bottom={0}
            left={0}
            right={0}
            bg="rgba(10, 15, 31, 0.95)"
            backdropFilter="blur(16px)"
            borderTop="1px solid"
            borderColor="rgba(255, 255, 255, 0.1)"
            px={4}
            py={2}
            zIndex={100}
        >
            <Flex justify="space-around" align="center" maxW="500px" mx="auto">
                {navItems.map((item) => {
                    const isActive = pathname === item.path;
                    const IconComponent = item.icon;
                    return (
                        <Flex
                            key={item.id}
                            direction="column"
                            align="center"
                            gap={1}
                            cursor="pointer"
                            onClick={() => router.push(item.path)}
                            py={2}
                            px={4}
                            borderRadius="xl"
                            bg={isActive ? 'rgba(124, 58, 237, 0.2)' : 'transparent'}
                            transition="all 0.2s"
                            _hover={{ bg: 'rgba(255, 255, 255, 0.05)' }}
                        >
                            <IconComponent
                                size={24}
                                color={isActive ? '#7c3aed' : 'rgba(255, 255, 255, 0.7)'}
                            />
                            <Text
                                fontSize="xs"
                                color={isActive ? 'white' : 'rgba(255, 255, 255, 0.7)'}
                                fontWeight={isActive ? '600' : '400'}
                            >
                                {item.label}
                            </Text>
                        </Flex>
                    );
                })}
            </Flex>
        </Box>
    );
}
