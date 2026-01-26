'use client';

import { useState, useEffect } from 'react';
import { Box, Flex, Text } from '@chakra-ui/react';
import { useRouter } from 'next/navigation';
import { FiArrowLeft, FiEdit2, FiChevronRight } from 'react-icons/fi';
import { FaInstagram } from 'react-icons/fa';
import PageTransition from '@/components/layout/PageTransition';

interface UserData {
    id: string;
    name: string;
    phone?: string;
    email?: string;
    instagramHandle?: string;
    isPhoneVerified: boolean;
}

export default function ProfilePage() {
    const router = useRouter();
    const [userData, setUserData] = useState<UserData | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    // Fetch user data on mount
    useEffect(() => {
        const fetchUser = async () => {
            try {
                const response = await fetch('/api/auth/me');
                if (response.ok) {
                    const data = await response.json();
                    setUserData(data.user);
                } else {
                    // Not authenticated, redirect to login
                    router.push('/bucketlist');
                }
            } catch (error) {
                console.error('Failed to fetch user:', error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchUser();
    }, [router]);

    const handleSignOut = async () => {
        try {
            await fetch('/api/auth/logout', { method: 'POST' });
            router.push('/bucketlist');
        } catch (error) {
            console.error('Logout failed:', error);
        }
    };

    const handleDeleteAccount = () => {
        const confirmed = confirm('Are you sure you want to delete your account? This action cannot be undone.');
        if (confirmed) {
            // TODO: Implement account deletion API
            console.log('Deleting account...');
            router.push('/');
        }
    };

    if (isLoading) {
        return (
            <PageTransition>
                <Box minH="100vh" bg="#0a0a14" display="flex" alignItems="center" justifyContent="center">
                    <Text color="white">Loading...</Text>
                </Box>
            </PageTransition>
        );
    }

    if (!userData) {
        return null; // Will redirect in useEffect
    }

    return (
        <PageTransition>
            <Box minH="100vh" bg="#0a0a14" pb={32}>
                {/* Header */}
                <Flex align="center" px={5} py={4}>
                    <Box
                        as="button"
                        onClick={() => router.back()}
                        color="rgba(255, 255, 255, 0.6)"
                        _hover={{ color: 'white' }}
                        transition="color 0.2s"
                    >
                        <FiArrowLeft size={24} />
                    </Box>
                </Flex>

                {/* Profile Header */}
                <Box px={5} mb={6}>
                    <Flex align="center" gap={4}>
                        {/* Avatar */}
                        <Box position="relative">
                            <Flex
                                w={16}
                                h={16}
                                bg="linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)"
                                borderRadius="full"
                                align="center"
                                justify="center"
                            >
                                <Box
                                    w={10}
                                    h={10}
                                    bg="rgba(255, 255, 255, 0.3)"
                                    borderRadius="full"
                                    display="flex"
                                    alignItems="center"
                                    justifyContent="center"
                                >
                                    <Box
                                        w={4}
                                        h={4}
                                        bg="white"
                                        borderRadius="full"
                                        mb={-2}
                                    />
                                </Box>
                            </Flex>
                            {/* Instagram badge */}
                            <Flex
                                position="absolute"
                                bottom={-1}
                                right={-1}
                                w={6}
                                h={6}
                                borderRadius="lg"
                                align="center"
                                justify="center"
                                bg="linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)"
                                border="2px solid #0a0a14"
                            >
                                <FaInstagram size={12} color="white" />
                            </Flex>
                        </Box>

                        {/* Name */}
                        <Flex flex={1} align="center" justify="space-between">
                            <Text fontSize="xl" fontWeight="600" color="white">
                                {userData.name}
                            </Text>
                            <Box
                                as="button"
                                w={10}
                                h={10}
                                bg="rgba(255, 255, 255, 0.05)"
                                border="1px solid rgba(255, 255, 255, 0.1)"
                                borderRadius="lg"
                                display="flex"
                                alignItems="center"
                                justifyContent="center"
                                color="rgba(255, 255, 255, 0.5)"
                                _hover={{ color: 'white', bg: 'rgba(255, 255, 255, 0.1)' }}
                                transition="all 0.2s"
                            >
                                <FiEdit2 size={16} />
                            </Box>
                        </Flex>
                    </Flex>
                </Box>

                {/* Info Cards */}
                <Flex direction="column" gap={3} px={5}>
                    {/* WhatsApp */}
                    <Box
                        bg="rgba(139, 92, 246, 0.15)"
                        border="1px solid rgba(139, 92, 246, 0.3)"
                        borderRadius="xl"
                        p={4}
                    >
                        <Flex justify="space-between" align="center">
                            <Flex direction="column" gap={1}>
                                <Text fontSize="xs" color="rgba(255, 255, 255, 0.5)">
                                    Whatsapp
                                </Text>
                                <Flex align="center" gap={2}>
                                    <Text fontSize="md" fontWeight="500" color="white">
                                        {userData.phone || 'Not set'}
                                    </Text>
                                    {userData.isPhoneVerified && (
                                        <Flex
                                            align="center"
                                            gap={1}
                                            bg="rgba(34, 197, 94, 0.2)"
                                            px={2}
                                            py={0.5}
                                            borderRadius="full"
                                        >
                                            <Box w={3} h={3} bg="green.400" borderRadius="full" display="flex" alignItems="center" justifyContent="center">
                                                <Text fontSize="8px" color="white">✓</Text>
                                            </Box>
                                            <Text fontSize="xs" color="green.400" fontWeight="500">
                                                Verified
                                            </Text>
                                        </Flex>
                                    )}
                                </Flex>
                            </Flex>
                            <Box color="rgba(255, 255, 255, 0.5)">
                                <FiEdit2 size={16} />
                            </Box>
                        </Flex>
                    </Box>

                    {/* Email */}
                    <Box
                        bg="rgba(139, 92, 246, 0.1)"
                        border="1px solid rgba(139, 92, 246, 0.2)"
                        borderRadius="xl"
                        p={4}
                    >
                        <Flex justify="space-between" align="center">
                            <Flex direction="column" gap={1}>
                                <Text fontSize="xs" color="rgba(255, 255, 255, 0.5)">
                                    Email
                                </Text>
                                <Text fontSize="md" fontWeight="500" color="white">
                                    {userData.email || 'Not set'}
                                </Text>
                            </Flex>
                            <Box color="rgba(255, 255, 255, 0.5)">
                                <FiEdit2 size={16} />
                            </Box>
                        </Flex>
                    </Box>

                    {/* Instagram Handle */}
                    <Box
                        bg="rgba(139, 92, 246, 0.08)"
                        border="1px solid rgba(139, 92, 246, 0.15)"
                        borderRadius="xl"
                        p={4}
                    >
                        <Flex justify="space-between" align="center">
                            <Flex direction="column" gap={1}>
                                <Text fontSize="xs" color="rgba(255, 255, 255, 0.5)">
                                    Instagram handle
                                </Text>
                                <Text fontSize="md" fontWeight="500" color="white">
                                    {userData.instagramHandle || 'Not set'}
                                </Text>
                            </Flex>
                            <Box color="rgba(255, 255, 255, 0.5)">
                                <FiEdit2 size={16} />
                            </Box>
                        </Flex>
                    </Box>

                    {/* Traveler Preferences */}
                    <Box
                        bg="rgba(139, 92, 246, 0.05)"
                        border="1px solid rgba(139, 92, 246, 0.1)"
                        borderRadius="xl"
                        p={4}
                        minH="120px"
                    >
                        <Flex justify="space-between" align="flex-start">
                            <Text fontSize="sm" color="rgba(255, 255, 255, 0.5)">
                                Traveler Preferences
                            </Text>
                            <Box color="rgba(255, 255, 255, 0.5)">
                                <FiEdit2 size={16} />
                            </Box>
                        </Flex>
                    </Box>
                </Flex>

                {/* Links Section */}
                <Box mt={8} px={5}>
                    {/* Terms & Conditions */}
                    <Box
                        as="button"
                        w="full"
                        py={4}
                        borderTop="1px solid rgba(255, 255, 255, 0.05)"
                        display="flex"
                        alignItems="center"
                        justifyContent="space-between"
                        _hover={{ bg: 'rgba(255, 255, 255, 0.02)' }}
                        transition="all 0.2s"
                    >
                        <Text fontSize="sm" color="rgba(255, 255, 255, 0.6)">
                            Terms & conditions
                        </Text>
                        <FiChevronRight size={18} color="rgba(255, 255, 255, 0.4)" />
                    </Box>

                    {/* Delete Account */}
                    <Box
                        as="button"
                        onClick={handleDeleteAccount}
                        w="full"
                        py={4}
                        borderTop="1px solid rgba(255, 255, 255, 0.05)"
                        display="flex"
                        alignItems="center"
                        justifyContent="space-between"
                        _hover={{ bg: 'rgba(255, 255, 255, 0.02)' }}
                        transition="all 0.2s"
                    >
                        <Text fontSize="sm" color="red.400">
                            Delete Account
                        </Text>
                        <FiChevronRight size={18} color="rgba(255, 255, 255, 0.4)" />
                    </Box>
                </Box>

                {/* Sign Out Button */}
                <Box px={5} mt={8}>
                    <Box
                        as="button"
                        onClick={handleSignOut}
                        w="full"
                        bg="rgba(255, 255, 255, 0.9)"
                        color="gray.900"
                        py={4}
                        borderRadius="full"
                        fontWeight="600"
                        fontSize="sm"
                        _hover={{
                            bg: 'white',
                            transform: 'translateY(-1px)',
                        }}
                        transition="all 0.2s"
                    >
                        Sign Out
                    </Box>
                </Box>
            </Box>
        </PageTransition>
    );
}
