'use client';

import { useState, useEffect, Suspense } from 'react';
import { Box, Flex, Text, Input, Center, Spinner } from '@chakra-ui/react';
import { useRouter, useSearchParams } from 'next/navigation';
import { FiArrowLeft, FiX } from 'react-icons/fi';
import PageTransition from '@/components/layout/PageTransition';

function OnboardingContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [instagramHandle, setInstagramHandle] = useState('');
    const [whatsappNumber, setWhatsappNumber] = useState('');
    const [isVerifying, setIsVerifying] = useState(false);
    const [isVerified, setIsVerified] = useState(false);

    // Pre-fill WhatsApp number from sign-in if available
    useEffect(() => {
        const phone = searchParams.get('phone');
        if (phone) {
            setWhatsappNumber(phone);
        }
    }, [searchParams]);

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

    const handleProceed = () => {
        if (!instagramHandle.trim()) {
            alert('Please enter your Instagram handle');
            return;
        }
        if (!whatsappNumber.trim()) {
            alert('Please enter your WhatsApp number');
            return;
        }
        // TODO: Save user data and proceed to main app
        console.log('User data:', { instagramHandle, whatsappNumber });
        router.push('/my-bucketlist');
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
                                _focus={{ boxShadow: 'none' }}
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
                        border="1px solid rgba(255, 255, 255, 0.08)"
                        borderRadius="xl"
                        px={4}
                        py={3}
                    >
                        <Input
                            type="tel"
                            placeholder="+91 98765 43210"
                            value={whatsappNumber}
                            onChange={(e) => setWhatsappNumber(e.target.value)}
                            bg="transparent"
                            border="none"
                            color="white"
                            fontSize="sm"
                            p={0}
                            _placeholder={{ color: 'rgba(255, 255, 255, 0.35)' }}
                            _focus={{ boxShadow: 'none' }}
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
        </Box>
    );
}

export default function OnboardingPage() {
    return (
        <PageTransition>
            <Suspense fallback={
                <Center minH="100vh" bg="#0a0a14">
                    <Spinner color="white" />
                </Center>
            }>
                <OnboardingContent />
            </Suspense>
        </PageTransition>
    );
}
