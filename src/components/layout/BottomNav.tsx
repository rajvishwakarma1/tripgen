'use client';

import { Box, Flex, Text } from '@chakra-ui/react';
import { usePathname, useRouter } from 'next/navigation';
import { FiHome, FiPlay, FiBookmark } from 'react-icons/fi';
import { motion } from 'framer-motion';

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
                    const isActive = item.id === 'bucketlist'
                        ? (pathname === '/bucketlist' || pathname === '/my-bucketlist')
                        : pathname === item.path;
                    const IconComponent = item.icon;
                    return (
                        <motion.div
                            key={item.id}
                            whileTap={{ scale: 0.95 }}
                            transition={{ duration: 0.15 }}
                        >
                            <Flex
                                direction="column"
                                align="center"
                                justify="center"
                                gap={1}
                                cursor="pointer"
                                onClick={() => router.push(item.path)}
                                bg={isActive ? 'rgba(255, 255, 255, 0.12)' : 'transparent'}
                                px={5}
                                py={2.5}
                                minW="80px"
                                borderRadius="full"
                                transition="all 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
                                _hover={{ bg: isActive ? 'rgba(255, 255, 255, 0.15)' : 'rgba(255, 255, 255, 0.08)' }}
                            >
                                <Box
                                    transform={isActive ? 'scale(1.1)' : 'scale(1)'}
                                    transition="transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
                                >
                                    <IconComponent
                                        size={20}
                                        color={isActive ? "white" : "rgba(255, 255, 255, 0.6)"}
                                    />
                                </Box>
                                <Text
                                    fontSize="10px"
                                    color={isActive ? "white" : "rgba(255, 255, 255, 0.6)"}
                                    fontWeight={isActive ? '600' : '500'}
                                    letterSpacing="0.02em"
                                    transition="color 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
                                >
                                    {item.label}
                                </Text>
                            </Flex>
                        </motion.div>
                    );
                })}
            </Flex>
        </Box>
    );
}
