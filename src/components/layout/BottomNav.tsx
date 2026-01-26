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

    // Hide bottom nav on specific pages
    if (pathname === '/chat' || pathname.startsWith('/auth')) return null;

    return (
        <Box
            position="fixed"
            bottom={6}
            left="50%"
            transform="translateX(-50%)"
            zIndex={100}
            width="auto"
        >
            <Flex
                bg="rgba(20, 20, 28, 0.85)"
                backdropFilter="blur(16px)"
                border="1px solid rgba(255, 255, 255, 0.08)"
                borderRadius="full"
                p={1.5}
                gap={1}
                boxShadow="0 8px 32px rgba(0, 0, 0, 0.4)"
            >
                {navItems.map((item) => {
                    // Determine if this item is active
                    // Handle special case for bucketlist which shares logic with my-bucketlist
                    let isActive = false;
                    if (item.id === 'bucketlist') {
                        isActive = pathname === '/bucketlist' || pathname === '/my-bucketlist' || pathname === '/profile';
                    } else {
                        isActive = pathname === item.path;
                    }

                    const IconComponent = item.icon;

                    return (
                        <Flex
                            key={item.id}
                            as="button"
                            onClick={() => router.push(item.path)}
                            direction="column"
                            align="center"
                            justify="center"
                            position="relative"
                            px={6}
                            py={2.5}
                            minW="80px"
                            borderRadius="full"
                            style={{ WebkitTapHighlightColor: 'transparent' }}
                        >
                            {/* Animated Background Pill */}
                            {isActive && (
                                <motion.div
                                    layoutId="nav-pill"
                                    transition={{
                                        type: "spring",
                                        stiffness: 350,
                                        damping: 30
                                    } as any}
                                    style={{
                                        position: 'absolute',
                                        top: 0,
                                        left: 0,
                                        right: 0,
                                        bottom: 0,
                                        backgroundColor: 'rgba(255, 255, 255, 0.15)',
                                        borderRadius: '9999px',
                                        zIndex: 0
                                    }}
                                />
                            )}

                            {/* Icon & Label */}
                            <Flex
                                direction="column"
                                align="center"
                                gap={1}
                                zIndex={1}
                                position="relative"
                            >
                                <IconComponent
                                    size={20}
                                    color={isActive ? "white" : "rgba(255, 255, 255, 0.6)"}
                                    style={{
                                        transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                                        transform: isActive ? 'scale(1.1)' : 'scale(1)'
                                    }}
                                />
                                <Text
                                    fontSize="10px"
                                    color={isActive ? "white" : "rgba(255, 255, 255, 0.6)"}
                                    fontWeight={isActive ? '600' : '500'}
                                    letterSpacing="0.02em"
                                    transition="color 0.2s ease"
                                >
                                    {item.label}
                                </Text>
                            </Flex>
                        </Flex>
                    );
                })}
            </Flex>
        </Box>
    );
}
