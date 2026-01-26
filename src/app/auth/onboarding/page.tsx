'use client';

import { useState, useEffect, Suspense } from 'react';
import { Box, Flex, Text, Input, Center, Spinner } from '@chakra-ui/react';
import { useRouter, useSearchParams } from 'next/navigation';
import { FiArrowLeft, FiX } from 'react-icons/fi';
import { useAuth } from '@/context/AuthContext';

function OnboardingContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const { user, refreshUser } = useAuth();
    const [instagramHandle, setInstagramHandle] = useState('');
    const [whatsappNumber, setWhatsappNumber] = useState('');
    const [isVerifying, setIsVerifying] = useState(false);
    const [isVerified, setIsVerified] = useState(false);

    // Pre-fill WhatsApp number from sign-in or current user if available
    useEffect(() => {
        let phone = searchParams.get('phone') || user?.phone;
        if (phone) {
            // Clean the number of existing spaces first
            const clean = phone.replace(/\s/g, '');
            // Format for display: +XX XXXXX XXXXX
            const formatted = clean.replace(/(\+\d{2})(\d{5})(\d+)/, '$1 $2 $3');
            setWhatsappNumber(formatted);
        }
    }, [searchParams, user]);

    const isPhoneReadOnly = !!(searchParams.get('phone') || user?.phone);
    const [showSkipModal, setShowSkipModal] = useState(false);

    const handleVerifyInstagram = async () => {
        if (!instagramHandle.trim()) {
            alert('Please enter your Instagram handle');
            return;
        }

        setIsVerifying(true);
        // TODO: Implement actual Instagram verification
        // Simulate verification delay
        setTimeout(() => {
            setIsVerifying(false);
            setIsVerified(true);
        }, 1500);
    };

    const handleProceed = async () => {
        // Check if either field is missing
        if (!instagramHandle.trim() || !whatsappNumber.trim()) {
            setShowSkipModal(true);
            return;
        }
        // TODO: Save user data and proceed to main app
        console.log('User data:', { instagramHandle, whatsappNumber });
        await refreshUser();
        router.push('/');
    };

    const handleSkipAndProceed = async () => {
        setShowSkipModal(false);
        console.log('User data (partial):', { instagramHandle, whatsappNumber });
        await refreshUser();
        router.push('/');
    };

    return (
        <Box minH="100vh" bg="#0a0a14" position="relative">
            {/* Header */}
            <Flex justify="space-between" align="center" px={5} py={4}>
                <Box
                    as="button"
                    onClick={() => router.back()}
                    color="rgba(255, 255, 255, 0.6)"
                    _hover={{ color: 'white' }}
                    transition="color 0.2s"
                >
                    <FiArrowLeft size={24} />
                </Box>
                <Box
                    as="button"
                    onClick={() => router.push('/')}
                    color="rgba(255, 255, 255, 0.6)"
                    _hover={{ color: 'white' }}
                    transition="color 0.2s"
                >
                    <FiX size={24} />
                </Box>
            </Flex>

            {/* Content */}
            <Flex direction="column" px={6} pt={4} pb={24}>
                {/* Title */}
                <Text
                    fontSize="xl"
                    fontWeight="600"
                    color="white"
                    mb={2}
                >
                    Help us with your missing details
                </Text>
                <Text
                    fontSize="sm"
                    color="rgba(255, 255, 255, 0.5)"
                    mb={8}
                >
                    so that you can start sharing reels via DM
                </Text>

                {/* Instagram Handle */}
                <Flex direction="column" gap={3} mb={6}>
                    <Text fontSize="sm" color="white" fontWeight="500">
                        Your Instagram handle
                    </Text>
                    <Box
                        bg="rgba(255, 255, 255, 0.04)"
                        border="1px solid rgba(255, 255, 255, 0.08)"
                        borderRadius="xl"
                        p={1}
                        pl={4}
                    >
                        <Flex align="center" gap={2}>
                            <Input
                                placeholder="your_handle"
                                value={instagramHandle}
                                onChange={(e) => {
                                    setInstagramHandle(e.target.value.replace(/^@+/, ''));
                                    setIsVerified(false);
                                }}
                                bg="transparent"
                                border="none"
                                color="white"
                                fontSize="sm"
                                flex={1}
                                p={0}
                                py={3}
                                _placeholder={{ color: 'rgba(255, 255, 255, 0.35)' }}
                                _focus={{ boxShadow: 'none', outline: 'none' }}
                            />
                            <Box
                                as="button"
                                onClick={() => !isVerifying && handleVerifyInstagram()}
                                bg={isVerified ? 'green.500' : 'rgba(139, 92, 246, 0.8)'}
                                color="white"
                                px={4}
                                py={2}
                                borderRadius="lg"
                                fontSize="sm"
                                fontWeight="500"
                                _hover={{
                                    bg: isVerified ? 'green.600' : 'rgba(139, 92, 246, 1)',
                                }}
                                transition="all 0.2s"
                                opacity={isVerifying ? 0.7 : 1}
                                cursor={isVerifying ? 'not-allowed' : 'pointer'}
                            >
                                {isVerifying ? 'Verifying...' : isVerified ? '✓ Verified' : 'Verify'}
                            </Box>
                        </Flex>
                    </Box>
                </Flex>

                {/* WhatsApp Number */}
                <Flex direction="column" gap={3}>
                    <Text fontSize="sm" color="white" fontWeight="500">
                        Your Whatsapp number
                    </Text>
                    <Box
                        bg="rgba(255, 255, 255, 0.04)"
                        border={isPhoneReadOnly ? 'none' : '1px solid rgba(255, 255, 255, 0.08)'}
                        borderRadius="xl"
                        px={4}
                        py={3}
                        opacity={isPhoneReadOnly ? 0.6 : 1}
                    >
                        <Input
                            type="tel"
                            placeholder="+91 98765 43210"
                            value={whatsappNumber}
                            onChange={(e) => setWhatsappNumber(e.target.value)}
                            isReadOnly={isPhoneReadOnly}
                            bg="transparent"
                            border="none"
                            color="white"
                            fontSize="sm"
                            p={0}
                            _placeholder={{ color: 'rgba(255, 255, 255, 0.35)' }}
                            _focus={{ boxShadow: 'none', outline: 'none' }}
                            cursor={isPhoneReadOnly ? 'default' : 'text'}
                        />
                    </Box>
                </Flex>
            </Flex>

            {/* Background glow effect */}
            <Box
                position="absolute"
                bottom="20%"
                left="50%"
                transform="translateX(-50%)"
                w="400px"
                h="400px"
                bg="radial-gradient(circle, rgba(139, 92, 246, 0.15) 0%, transparent 70%)"
                borderRadius="full"
                filter="blur(60px)"
                pointerEvents="none"
            />

            {/* Bottom CTA */}
            <Box
                position="fixed"
                bottom={0}
                left={0}
                right={0}
                p={6}
                bg="linear-gradient(to top, rgba(10, 10, 20, 1) 0%, rgba(10, 10, 20, 0.95) 80%, transparent 100%)"
            >
                <Box
                    as="button"
                    onClick={handleProceed}
                    w="full"
                    maxW="360px"
                    mx="auto"
                    display="block"
                    bg="white"
                    color="gray.900"
                    py={4}
                    borderRadius="full"
                    fontWeight="600"
                    fontSize="sm"
                    _hover={{
                        transform: 'translateY(-1px)',
                        boxShadow: '0 8px 30px rgba(255, 255, 255, 0.2)',
                    }}
                    transition="all 0.2s"
                >
                    Proceed to setup
                </Box>
            </Box>

            {/* Skip Modal */}
            {showSkipModal && (
                <Box
                    position="fixed"
                    top={0}
                    left={0}
                    right={0}
                    bottom={0}
                    bg="rgba(10, 10, 20, 0.9)"
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                    zIndex={1000}
                    px={6}
                    onClick={() => setShowSkipModal(false)}
                >
                    <Box
                        bg="rgba(255, 255, 255, 0.04)"
                        borderRadius="2xl"
                        p={5}
                        maxW="320px"
                        w="full"
                        border="1px solid rgba(255, 255, 255, 0.08)"
                        onClick={(e: React.MouseEvent) => e.stopPropagation()}
                    >
                        <Text fontSize="md" fontWeight="500" color="white" mb={1}>
                            You're missing out
                        </Text>
                        <Text fontSize="xs" color="rgba(255, 255, 255, 0.4)" mb={4}>
                            Adding these details unlocks:
                        </Text>

                        <Flex direction="column" gap={3} mb={5}>
                            {/* Show Instagram benefit only if Instagram is missing */}
                            {!instagramHandle.trim() && (
                                <Flex
                                    align="center"
                                    gap={3}
                                    bg="rgba(255, 255, 255, 0.03)"
                                    p={3}
                                    borderRadius="xl"
                                >
                                    <Text fontSize="lg">📸</Text>
                                    <Text fontSize="xs" color="rgba(255, 255, 255, 0.7)">
                                        Share saved reels directly via DM
                                    </Text>
                                </Flex>
                            )}

                            {/* Show WhatsApp benefit only if WhatsApp is missing */}
                            {!whatsappNumber.trim() && (
                                <Flex
                                    align="center"
                                    gap={3}
                                    bg="rgba(255, 255, 255, 0.03)"
                                    p={3}
                                    borderRadius="xl"
                                >
                                    <Text fontSize="lg">💬</Text>
                                    <Text fontSize="xs" color="rgba(255, 255, 255, 0.7)">
                                        Get itinerary updates on WhatsApp
                                    </Text>
                                </Flex>
                            )}
                        </Flex>

                        <Flex gap={3}>
                            <Box
                                as="button"
                                flex={1}
                                py={3}
                                borderRadius="full"
                                bg="transparent"
                                border="1px solid rgba(255, 255, 255, 0.1)"
                                color="rgba(255, 255, 255, 0.5)"
                                fontSize="xs"
                                fontWeight="500"
                                _hover={{ borderColor: 'rgba(255, 255, 255, 0.2)' }}
                                transition="all 0.2s"
                                onClick={handleSkipAndProceed}
                            >
                                Skip
                            </Box>
                            <Box
                                as="button"
                                flex={1}
                                py={3}
                                borderRadius="full"
                                bg="white"
                                color="gray.900"
                                fontSize="xs"
                                fontWeight="600"
                                _hover={{ opacity: 0.9 }}
                                transition="all 0.2s"
                                onClick={() => setShowSkipModal(false)}
                            >
                                Complete profile
                            </Box>
                        </Flex>
                    </Box>
                </Box>
            )}
        </Box>
    );
}

export default function OnboardingPage() {
    return (
        <Suspense fallback={
            <Center minH="100vh" bg="#0a0a14">
                <Spinner color="white" />
            </Center>
        }>
            <OnboardingContent />
        </Suspense>
    );
}
