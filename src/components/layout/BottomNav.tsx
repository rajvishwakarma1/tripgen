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

    if (pathname === '/chat') return null;

    return (
        <Box
            position="fixed"
            bottom={4}
            left="50%"
            transform="translateX(-50%)"
            zIndex={100}
        >
            <Flex
                bg="rgba(30, 30, 40, 0.9)"
                backdropFilter="blur(20px)"
                border="1px solid rgba(255, 255, 255, 0.1)"
                borderRadius="full"
                px={2}
                py={2}
                gap={1}
            >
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
                            bg={isActive ? 'rgba(255, 255, 255, 0.1)' : 'transparent'}
                            px={6}
                            py={2}
                            borderRadius="full"
                            transition="all 0.2s ease"
                            _hover={{ bg: 'rgba(255, 255, 255, 0.08)' }}
                        >
                            <IconComponent
                                size={20}
                                color="white"
                            />
                            <Text
                                fontSize="xs"
                                color="white"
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
