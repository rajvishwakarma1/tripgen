'use client';

import { useState } from 'react';
import { Box, Flex, Text, Input } from '@chakra-ui/react';
import { useRouter } from 'next/navigation';
import { FiArrowRight, FiX, FiCheck, FiRefreshCw } from 'react-icons/fi';
import { APP_NAME } from '@/lib/constants';

type AuthStep = 'phone' | 'otp';

export default function WhatsAppAuthPage() {
    const router = useRouter();
    const [step, setStep] = useState<AuthStep>('phone');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [countryCode] = useState('+91');
    const [otp, setOtp] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const fullPhoneNumber = `${countryCode}${phoneNumber}`;

    const handleSendOTP = async () => {
        if (!phoneNumber || phoneNumber.length < 10) {
            setError('Please enter a valid 10-digit phone number');
            return;
        }

        setIsLoading(true);
        setError('');

        try {
            const response = await fetch('/api/auth/whatsapp/send-otp', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ phone: fullPhoneNumber }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Failed to send OTP');
            }

            // Move to OTP step
            setStep('otp');

            // Show dev OTP in console (only in development)
            if (data.devOtp) {
                console.log('Dev OTP:', data.devOtp);
            }

        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to send OTP');
        } finally {
            setIsLoading(false);
        }
    };

    const handleVerifyOTP = async () => {
        if (!otp || otp.length !== 6) {
            setError('Please enter the 6-digit OTP');
            return;
        }

        setIsLoading(true);
        setError('');

        try {
            const response = await fetch('/api/auth/whatsapp/verify-otp', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ phone: fullPhoneNumber, otp }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Invalid OTP');
            }

            // Login successful - redirect based on whether new user
            if (data.user?.isNewUser) {
                router.push(`/auth/onboarding?phone=${encodeURIComponent(fullPhoneNumber)}`);
            } else {
                router.push('/my-bucketlist');
            }

        } catch (err) {
            setError(err instanceof Error ? err.message : 'Verification failed');
        } finally {
            setIsLoading(false);
        }
    };

    const handleResendOTP = async () => {
        setOtp('');
        setError('');
        await handleSendOTP();
    };

    return (
        <Box minH="100vh" bg="#0a0a14" position="relative" overflow="hidden">
            {/* Header */}
            <Flex
                justify="space-between"
                align="center"
                px={5}
                py={4}
                position="relative"
                zIndex={10}
            >
                {/* App Logo */}
                <Flex
                    align="center"
                    gap={2}
                    bg="rgba(139, 92, 246, 0.9)"
                    px={3}
                    py={1.5}
                    borderRadius="lg"
                >
                    <Box
                        w={5}
                        h={5}
                        bg="white"
                        borderRadius="md"
                        display="flex"
                        alignItems="center"
                        justifyContent="center"
                        fontSize="xs"
                    >
                        ✈️
                    </Box>
                    <Text color="white" fontWeight="600" fontSize="sm">
                        {APP_NAME}
                    </Text>
                </Flex>

                {/* Close Button */}
                <Box
                    as="button"
                    onClick={() => router.push('/')}
                    color="rgba(255, 255, 255, 0.5)"
                    _hover={{ color: 'white' }}
                    transition="color 0.2s"
                >
                    <FiX size={24} />
                </Box>
            </Flex>

            {/* Phone Mockup Illustration */}
            <Box position="relative" h="360px" mt={4}>
                {/* Background glow */}
                <Box
                    position="absolute"
                    top="50%"
                    left="50%"
                    transform="translate(-50%, -50%)"
                    w="300px"
                    h="300px"
                    bg="radial-gradient(circle, rgba(139, 92, 246, 0.25) 0%, transparent 70%)"
                    borderRadius="full"
                    filter="blur(40px)"
                />

                {/* Phone frame */}
                <Box
                    position="absolute"
                    top="50%"
                    left="50%"
                    transform="translate(-50%, -50%)"
                    w="200px"
                    h="320px"
                    bg="linear-gradient(145deg, #1a1a2e 0%, #16162a 100%)"
                    borderRadius="3xl"
                    border="3px solid rgba(255, 255, 255, 0.08)"
                    boxShadow="0 30px 60px rgba(0, 0, 0, 0.5)"
                    overflow="hidden"
                >
                    {/* Status bar */}
                    <Flex justify="center" py={2}>
                        <Box w="60px" h="5px" bg="rgba(255, 255, 255, 0.1)" borderRadius="full" />
                    </Flex>

                    {/* Chat content */}
                    <Flex direction="column" p={3} gap={3} h="calc(100% - 40px)">
                        {/* AI Bot avatar */}
                        <Flex direction="column" align="center" gap={2} py={4}>
                            <Box position="relative">
                                <Flex
                                    w={16}
                                    h={16}
                                    bg="linear-gradient(135deg, #8b5cf6 0%, #a855f7 100%)"
                                    borderRadius="full"
                                    align="center"
                                    justify="center"
                                    boxShadow="0 0 30px rgba(139, 92, 246, 0.5)"
                                >
                                    <Text fontSize="2xl">🤖</Text>
                                </Flex>
                                {/* Sparkles */}
                                <Box position="absolute" top="-2px" right="-2px" fontSize="xs">✨</Box>
                                <Box position="absolute" bottom="-2px" left="-2px" fontSize="xs">✨</Box>
                            </Box>
                            <Text fontSize="xs" color="rgba(255, 255, 255, 0.6)" textAlign="center">
                                Your AI Travel Buddy
                            </Text>
                        </Flex>

                        {/* Chat skeleton */}
                        <Flex direction="column" gap={2}>
                            <Box w="70%" h={3} bg="rgba(139, 92, 246, 0.2)" borderRadius="full" />
                            <Box w="50%" h={3} bg="rgba(139, 92, 246, 0.15)" borderRadius="full" />
                            <Box w="80%" h={3} bg="rgba(139, 92, 246, 0.1)" borderRadius="full" alignSelf="flex-end" />
                        </Flex>
                    </Flex>
                </Box>

                {/* Floating itinerary card */}
                <Box
                    position="absolute"
                    top="60%"
                    right="15%"
                    bg="rgba(139, 92, 246, 0.9)"
                    px={3}
                    py={2}
                    borderRadius="lg"
                    fontSize="xs"
                    color="white"
                    fontWeight="500"
                    boxShadow="0 10px 30px rgba(139, 92, 246, 0.3)"
                    transform="rotate(3deg)"
                >
                    📍 Custom 10 Day itinerary
                </Box>
            </Box>

            {/* Bottom Section */}
            <Box
                position="absolute"
                bottom={0}
                left={0}
                right={0}
                bg="#0a0a14"
                px={6}
                pt={6}
                pb={10}
            >
                <Flex direction="column" gap={4} maxW="360px" mx="auto">
                    {/* Title */}
                    <Flex align="center" justify="center" gap={2}>
                        <Text color="white" fontSize="lg" fontWeight="600">
                            Sign in with
                        </Text>
                        <Text color="#25D366" fontSize="lg" fontWeight="700">
                            WhatsApp
                        </Text>
                    </Flex>

                    {/* Error Message */}
                    {error && (
                        <Box
                            bg="rgba(239, 68, 68, 0.1)"
                            border="1px solid rgba(239, 68, 68, 0.3)"
                            borderRadius="lg"
                            px={3}
                            py={2}
                        >
                            <Text color="red.400" fontSize="sm" textAlign="center">
                                {error}
                            </Text>
                        </Box>
                    )}

                    {step === 'phone' ? (
                        /* Phone Input */
                        <Box
                            bg="rgba(255, 255, 255, 0.04)"
                            border="1px solid rgba(255, 255, 255, 0.08)"
                            borderRadius="xl"
                            p={3}
                        >
                            <Flex align="center" gap={3}>
                                {/* Country Flag & Code */}
                                <Flex
                                    align="center"
                                    gap={2}
                                    color="rgba(255, 255, 255, 0.7)"
                                    cursor="pointer"
                                    flexShrink={0}
                                >
                                    {/* India Flag */}
                                    <Box
                                        w={6}
                                        h={4}
                                        borderRadius="sm"
                                        overflow="hidden"
                                        display="flex"
                                        flexDirection="column"
                                    >
                                        <Box flex={1} bg="#FF9933" />
                                        <Box flex={1} bg="white" />
                                        <Box flex={1} bg="#138808" />
                                    </Box>
                                    <Text fontSize="xs" color="rgba(255, 255, 255, 0.5)">▼</Text>
                                </Flex>

                                {/* Divider */}
                                <Box w="1px" h={6} bg="rgba(255, 255, 255, 0.1)" />

                                {/* Phone Input */}
                                <Flex align="center" flex={1} gap={1}>
                                    <Text color="rgba(255, 255, 255, 0.5)" fontSize="sm">
                                        {countryCode}
                                    </Text>
                                    <Input
                                        type="tel"
                                        placeholder="98765 -----"
                                        value={phoneNumber}
                                        onChange={(e) => {
                                            setPhoneNumber(e.target.value.replace(/\D/g, ''));
                                            setError('');
                                        }}
                                        bg="transparent"
                                        border="none"
                                        color="white"
                                        fontSize="sm"
                                        p={0}
                                        _placeholder={{ color: 'rgba(255, 255, 255, 0.35)' }}
                                        _focus={{ boxShadow: 'none' }}
                                        maxLength={10}
                                        disabled={isLoading}
                                    />
                                </Flex>

                                {/* Submit Arrow */}
                                <Box
                                    as="button"
                                    onClick={() => !isLoading && handleSendOTP()}
                                    color={isLoading ? 'rgba(255, 255, 255, 0.3)' : 'rgba(255, 255, 255, 0.6)'}
                                    _hover={{ color: isLoading ? 'rgba(255, 255, 255, 0.3)' : 'white' }}
                                    transition="color 0.2s"
                                    cursor={isLoading ? 'not-allowed' : 'pointer'}
                                >
                                    <FiArrowRight size={20} />
                                </Box>
                            </Flex>
                        </Box>
                    ) : (
                        /* OTP Input */
                        <Flex direction="column" gap={3}>
                            <Text fontSize="sm" color="rgba(255, 255, 255, 0.6)" textAlign="center">
                                Enter the 6-digit code sent to {fullPhoneNumber}
                            </Text>
                            <Box
                                bg="rgba(255, 255, 255, 0.04)"
                                border="1px solid rgba(255, 255, 255, 0.08)"
                                borderRadius="xl"
                                p={3}
                            >
                                <Flex align="center" gap={3}>
                                    <Input
                                        type="text"
                                        placeholder="Enter OTP"
                                        value={otp}
                                        onChange={(e) => {
                                            setOtp(e.target.value.replace(/\D/g, ''));
                                            setError('');
                                        }}
                                        bg="transparent"
                                        border="none"
                                        color="white"
                                        fontSize="lg"
                                        fontWeight="600"
                                        textAlign="center"
                                        letterSpacing="0.3em"
                                        p={0}
                                        _placeholder={{ color: 'rgba(255, 255, 255, 0.35)', letterSpacing: 'normal' }}
                                        _focus={{ boxShadow: 'none' }}
                                        maxLength={6}
                                        disabled={isLoading}
                                    />

                                    {/* Verify Button */}
                                    <Box
                                        as="button"
                                        onClick={() => !isLoading && handleVerifyOTP()}
                                        bg="rgba(37, 211, 102, 0.9)"
                                        color="white"
                                        p={2}
                                        borderRadius="lg"
                                        _hover={{ bg: 'rgba(37, 211, 102, 1)' }}
                                        transition="all 0.2s"
                                        cursor={isLoading ? 'not-allowed' : 'pointer'}
                                    >
                                        <FiCheck size={20} />
                                    </Box>
                                </Flex>
                            </Box>

                            {/* Resend OTP */}
                            <Flex justify="center" align="center" gap={2}>
                                <Text fontSize="xs" color="rgba(255, 255, 255, 0.5)">
                                    Didn't receive the code?
                                </Text>
                                <Box
                                    as="button"
                                    onClick={() => !isLoading && handleResendOTP()}
                                    color="rgba(139, 92, 246, 0.8)"
                                    fontSize="xs"
                                    fontWeight="500"
                                    _hover={{ color: 'rgba(139, 92, 246, 1)' }}
                                    display="flex"
                                    alignItems="center"
                                    gap={1}
                                    cursor={isLoading ? 'not-allowed' : 'pointer'}
                                >
                                    <FiRefreshCw size={12} />
                                    Resend
                                </Box>
                            </Flex>
                        </Flex>
                    )}

                    {/* Terms of Service */}
                    <Text
                        fontSize="xs"
                        color="rgba(139, 92, 246, 0.7)"
                        textAlign="center"
                    >
                        By continuing, you agree to our{' '}
                        <Text as="span" textDecoration="underline" cursor="pointer">
                            Terms of Service
                        </Text>
                    </Text>
                </Flex>
            </Box>
        </Box>
    );
}
