'use client';

import { Box, Flex, Text } from '@chakra-ui/react';
import { usePathname, useRouter } from 'next/navigation';
import { FiHome, FiCompass, FiHeart } from 'react-icons/fi';

const navItems = [
    { id: 'home', label: 'Home', path: '/', icon: FiHome },
    { id: 'explore', label: 'Explore', path: '/trending', icon: FiCompass },
    { id: 'saved', label: 'Saved', path: '/bucketlist', icon: FiHeart },
];

export default function BottomNav() {
    const pathname = usePathname();
    const router = useRouter();

    if (pathname === '/chat') return null;

    return (
        <Box
            position="fixed"
            bottom={0}
            left={0}
            right={0}
            bg="rgba(12, 12, 29, 0.85)"
            backdropFilter="blur(20px)"
            borderTop="1px solid rgba(255, 255, 255, 0.05)"
            px={4}
            py={2}
            zIndex={100}
        >
            <Flex justify="space-around" align="center" maxW="400px" mx="auto">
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
                            px={5}
                            borderRadius="xl"
                            transition="all 0.2s ease"
                            opacity={isActive ? 1 : 0.5}
                            _hover={{ opacity: 0.8 }}
                        >
                            <IconComponent
                                size={20}
                                color={isActive ? 'rgba(139, 92, 246, 1)' : 'rgba(255, 255, 255, 0.9)'}
                            />
                            <Text
                                fontSize="10px"
                                color={isActive ? 'rgba(139, 92, 246, 1)' : 'rgba(255, 255, 255, 0.9)'}
                                fontWeight={isActive ? '600' : '400'}
                                letterSpacing="0.02em"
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
