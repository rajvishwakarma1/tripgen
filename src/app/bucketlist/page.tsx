'use client';

import { useState } from 'react';
import { Box, Flex, Text, Input } from '@chakra-ui/react';
import { FiHeart, FiLock } from 'react-icons/fi';
import { FaGoogle, FaApple } from 'react-icons/fa';

export default function BucketlistPage() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isSignedIn, setIsSignedIn] = useState(false);

    const savedItems = [
        { id: '1', title: 'Japan Cherry Blossom Tour', date: 'April 2026' },
        { id: '2', title: 'Swiss Alps Adventure', date: 'June 2026' },
        { id: '3', title: 'Bali Beach Retreat', date: 'August 2026' },
    ];

    if (!isSignedIn) {
        return (
            <>
                <Flex
                    minH="70vh"
                    align="center"
                    justify="center"
                    p={5}
                >
                    <Flex
                        direction="column"
                        align="center"
                        gap={6}
                        maxW="320px"
                        w="full"
                        textAlign="center"
                    >
                        <Box
                            w={16}
                            h={16}
                            bg="rgba(139, 92, 246, 0.1)"
                            borderRadius="2xl"
                            display="flex"
                            alignItems="center"
                            justifyContent="center"
                        >
                            <FiLock size={24} color="rgba(139, 92, 246, 0.8)" />
                        </Box>

                        <Flex direction="column" gap={2}>
                            <Text fontSize="xl" fontWeight="600" color="rgba(255, 255, 255, 0.95)">
                                Your saved trips
                            </Text>
                            <Text color="rgba(255, 255, 255, 0.45)" fontSize="sm" lineHeight="1.5">
                                Sign in to save destinations and access your itineraries
                            </Text>
                        </Flex>

                        <Box
                            as="button"
                            w="full"
                            bg="linear-gradient(135deg, rgba(139, 92, 246, 0.9) 0%, rgba(99, 102, 241, 0.9) 100%)"
                            color="white"
                            py={4}
                            borderRadius="xl"
                            fontWeight="500"
                            border="1px solid rgba(255, 255, 255, 0.1)"
                            onClick={() => setIsModalOpen(true)}
                            _hover={{
                                transform: 'translateY(-1px)',
                                boxShadow: '0 8px 30px rgba(139, 92, 246, 0.25)',
                            }}
                            transition="all 0.2s ease"
                        >
                            Continue with sign in
                        </Box>
                    </Flex>
                </Flex>

                {/* Modal */}
                {isModalOpen && (
                    <Box
                        position="fixed"
                        top={0}
                        left={0}
                        right={0}
                        bottom={0}
                        bg="rgba(0, 0, 0, 0.6)"
                        backdropFilter="blur(8px)"
                        display="flex"
                        alignItems="center"
                        justifyContent="center"
                        zIndex={1000}
                        onClick={() => setIsModalOpen(false)}
                    >
                        <Box
                            bg="rgba(20, 20, 35, 0.98)"
                            border="1px solid rgba(255, 255, 255, 0.08)"
                            borderRadius="2xl"
                            mx={5}
                            maxW="360px"
                            w="full"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <Flex justify="space-between" align="center" p={5} pb={0}>
                                <Text fontSize="lg" fontWeight="600" color="white">
                                    Sign in
                                </Text>
                                <Box
                                    as="button"
                                    onClick={() => setIsModalOpen(false)}
                                    color="rgba(255, 255, 255, 0.4)"
                                    fontSize="xl"
                                    _hover={{ color: 'white' }}
                                    transition="color 0.2s"
                                >
                                    ×
                                </Box>
                            </Flex>

                            <Flex direction="column" gap={3} p={5}>
                                <Box
                                    as="button"
                                    w="full"
                                    bg="rgba(255, 255, 255, 0.04)"
                                    border="1px solid rgba(255, 255, 255, 0.06)"
                                    borderRadius="xl"
                                    py={4}
                                    display="flex"
                                    alignItems="center"
                                    justifyContent="center"
                                    gap={3}
                                    color="white"
                                    fontSize="sm"
                                    fontWeight="500"
                                    _hover={{ bg: 'rgba(255, 255, 255, 0.08)' }}
                                    transition="all 0.2s"
                                >
                                    <FaGoogle size={16} />
                                    Continue with Google
                                </Box>

                                <Box
                                    as="button"
                                    w="full"
                                    bg="rgba(255, 255, 255, 0.04)"
                                    border="1px solid rgba(255, 255, 255, 0.06)"
                                    borderRadius="xl"
                                    py={4}
                                    display="flex"
                                    alignItems="center"
                                    justifyContent="center"
                                    gap={3}
                                    color="white"
                                    fontSize="sm"
                                    fontWeight="500"
                                    _hover={{ bg: 'rgba(255, 255, 255, 0.08)' }}
                                    transition="all 0.2s"
                                >
                                    <FaApple size={18} />
                                    Continue with Apple
                                </Box>

                                <Flex w="full" my={2} align="center">
                                    <Box flex={1} h="1px" bg="rgba(255, 255, 255, 0.06)" />
                                    <Text color="rgba(255, 255, 255, 0.3)" fontSize="xs" px={4}>
                                        or
                                    </Text>
                                    <Box flex={1} h="1px" bg="rgba(255, 255, 255, 0.06)" />
                                </Flex>

                                <Input
                                    placeholder="Phone number"
                                    bg="rgba(255, 255, 255, 0.03)"
                                    border="1px solid rgba(255, 255, 255, 0.06)"
                                    borderRadius="xl"
                                    color="white"
                                    py={6}
                                    fontSize="sm"
                                    _placeholder={{ color: 'rgba(255, 255, 255, 0.3)' }}
                                    _focus={{
                                        borderColor: 'rgba(139, 92, 246, 0.5)',
                                        boxShadow: '0 0 0 1px rgba(139, 92, 246, 0.2)',
                                    }}
                                />

                                <Box
                                    as="button"
                                    w="full"
                                    bg="rgba(139, 92, 246, 0.8)"
                                    color="white"
                                    py={4}
                                    borderRadius="xl"
                                    fontWeight="500"
                                    fontSize="sm"
                                    _hover={{ bg: 'rgba(139, 92, 246, 1)' }}
                                    transition="all 0.2s"
                                >
                                    Continue
                                </Box>
                            </Flex>
                        </Box>
                    </Box>
                )}
            </>
        );
    }

    return (
        <Box p={5}>
            <Flex direction="column" gap={6}>
                <Flex direction="column" gap={1}>
                    <Text fontSize="xl" fontWeight="600" color="rgba(255, 255, 255, 0.95)" letterSpacing="-0.02em">
                        Saved
                    </Text>
                    <Text fontSize="sm" color="rgba(255, 255, 255, 0.45)">
                        {savedItems.length} trips saved
                    </Text>
                </Flex>

                {savedItems.map((item) => (
                    <Box
                        key={item.id}
                        bg="rgba(255, 255, 255, 0.02)"
                        border="1px solid rgba(255, 255, 255, 0.05)"
                        borderRadius="xl"
                        p={4}
                    >
                        <Flex justify="space-between" align="center">
                            <Flex direction="column" gap={0}>
                                <Text fontWeight="500" color="rgba(255, 255, 255, 0.95)" fontSize="sm">
                                    {item.title}
                                </Text>
                                <Text fontSize="xs" color="rgba(255, 255, 255, 0.4)">
                                    {item.date}
                                </Text>
                            </Flex>
                            <FiHeart size={18} color="rgba(139, 92, 246, 0.8)" />
                        </Flex>
                    </Box>
                ))}
            </Flex>
        </Box>
    );
}
