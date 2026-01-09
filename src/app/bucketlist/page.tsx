'use client';

import { useState } from 'react';
import { Box, Flex, Text } from '@chakra-ui/react';
import { FiBookmark, FiLock } from 'react-icons/fi';
import SignInModal from '@/components/ui/SignInModal';
import GlassCard from '@/components/ui/GlassCard';

export default function BucketlistPage() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isSignedIn, setIsSignedIn] = useState(false);

    // Simulated saved items
    const savedItems = [
        { id: '1', title: 'Japan Cherry Blossom Tour', date: 'April 2026' },
        { id: '2', title: 'Swiss Alps Adventure', date: 'June 2026' },
        { id: '3', title: 'Bali Beach Retreat', date: 'August 2026' },
    ];

    if (!isSignedIn) {
        return (
            <>
                <Box
                    minH="60vh"
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                    p={4}
                >
                    <GlassCard maxW="400px" w="full" textAlign="center">
                        <Flex direction="column" align="center" gap={6}>
                            <Box
                                w={16}
                                h={16}
                                bg="rgba(124, 58, 237, 0.2)"
                                borderRadius="full"
                                display="flex"
                                alignItems="center"
                                justifyContent="center"
                            >
                                <FiLock size={32} color="#7c3aed" />
                            </Box>

                            <Flex direction="column" gap={2}>
                                <Text fontSize="xl" fontWeight="700" color="white">
                                    Your Bucketlist
                                </Text>
                                <Text color="rgba(255, 255, 255, 0.7)" textAlign="center">
                                    Sign in to save your favorite travel destinations and itineraries
                                </Text>
                            </Flex>

                            <Box
                                as="button"
                                w="full"
                                bg="#7c3aed"
                                color="white"
                                py={4}
                                borderRadius="xl"
                                fontWeight="600"
                                onClick={() => setIsModalOpen(true)}
                                _hover={{ bg: '#6d28d9' }}
                                transition="all 0.2s"
                            >
                                Sign in to continue
                            </Box>
                        </Flex>
                    </GlassCard>
                </Box>

                <SignInModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
            </>
        );
    }

    return (
        <Box p={4}>
            <Flex direction="column" gap={6}>
                {/* Header */}
                <Flex direction="column" gap={1}>
                    <Text fontSize="xl" fontWeight="700" color="white">
                        Your Bucketlist
                    </Text>
                    <Text fontSize="sm" color="rgba(255, 255, 255, 0.7)">
                        {savedItems.length} saved trips
                    </Text>
                </Flex>

                {/* Saved Items */}
                {savedItems.map((item) => (
                    <GlassCard key={item.id}>
                        <Flex justify="space-between" align="center">
                            <Flex direction="column" gap={0}>
                                <Text fontWeight="600" color="white">
                                    {item.title}
                                </Text>
                                <Text fontSize="sm" color="rgba(255, 255, 255, 0.7)">
                                    {item.date}
                                </Text>
                            </Flex>
                            <FiBookmark size={20} color="#7c3aed" />
                        </Flex>
                    </GlassCard>
                ))}
            </Flex>
        </Box>
    );
}
