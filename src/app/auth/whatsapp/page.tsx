'use client';

import { useState } from 'react';
import { Box, Flex, Text, Input } from '@chakra-ui/react';
import { useRouter } from 'next/navigation';
import { FiArrowLeft, FiArrowRight, FiX } from 'react-icons/fi';
import { APP_NAME } from '@/lib/constants';

export default function WhatsAppAuthPage() {
    const router = useRouter();
    const [phoneNumber, setPhoneNumber] = useState('');
    const [countryCode] = useState('+91');

    const handleSubmit = () => {
        if (!phoneNumber || phoneNumber.length < 10) {
            alert('Please enter a valid phone number');
            return;
        }
        // TODO: Implement OTP flow
        console.log('Send OTP to:', countryCode, phoneNumber);
        // Navigate to onboarding page with phone number
        router.push(`/auth/onboarding?phone=${countryCode}${phoneNumber}`);
    };

    const handleBack = () => {
        router.back();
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
                    bg="radial-gradient(circle, rgba(139, 92, 246, 0.15) 0%, transparent 70%)"
                    borderRadius="full"
                    filter="blur(40px)"
                />

                {/* Phone Frame */}
                <Flex justify="center" position="relative" h="full">
                    <Box
                        w="200px"
                        h="320px"
                        bg="linear-gradient(180deg, #1a1a2e 0%, #0f0f1a 100%)"
                        borderRadius="3xl"
                        border="3px solid rgba(139, 92, 246, 0.4)"
                        position="relative"
                        overflow="hidden"
                        boxShadow="0 25px 60px rgba(0, 0, 0, 0.5), 0 0 40px rgba(139, 92, 246, 0.2)"
                    >
                        {/* Notch */}
                        <Box
                            position="absolute"
                            top={2}
                            left="50%"
                            transform="translateX(-50%)"
                            w="60px"
                            h="6px"
                            bg="rgba(0, 0, 0, 0.5)"
                            borderRadius="full"
                        />

                        {/* Screen Content - Chat skeleton */}
                        <Flex direction="column" gap={3} p={4} pt={8}>
                            <Box w="70%" h={3} bg="rgba(255, 255, 255, 0.1)" borderRadius="full" />
                            <Box w="50%" h={3} bg="rgba(255, 255, 255, 0.08)" borderRadius="full" />
                            <Box w="60%" h={3} bg="rgba(255, 255, 255, 0.06)" borderRadius="full" />
                        </Flex>

                        {/* AI Bot Character */}
                        <Flex
                            position="absolute"
                            top="20%"
                            right="-30px"
                            w="90px"
                            h="90px"
                            bg="linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #a855f7 100%)"
                            borderRadius="2xl"
                            align="center"
                            justify="center"
                            boxShadow="0 10px 30px rgba(139, 92, 246, 0.4)"
                            transform="rotate(5deg)"
                        >
                            {/* Bot Face */}
                            <Flex direction="column" align="center" gap={1}>
                                {/* Eyes */}
                                <Flex gap={3}>
                                    <Box w={3} h={3} bg="white" borderRadius="full" opacity={0.9} />
                                    <Box w={3} h={3} bg="white" borderRadius="full" opacity={0.9} />
                                </Flex>
                                {/* Smile */}
                                <Box
                                    w={5}
                                    h={2.5}
                                    borderBottom="2px solid white"
                                    borderLeft="2px solid white"
                                    borderRight="2px solid white"
                                    borderBottomLeftRadius="full"
                                    borderBottomRightRadius="full"
                                    opacity={0.9}
                                />
                            </Flex>
                            {/* Antenna */}
                            <Box
                                position="absolute"
                                top="-8px"
                                right="30px"
                                w={2}
                                h={4}
                                bg="linear-gradient(to top, #8b5cf6, #a855f7)"
                                borderRadius="full"
                            />
                            <Box
                                position="absolute"
                                top="-12px"
                                right="28px"
                                w={3}
                                h={3}
                                bg="#fbbf24"
                                borderRadius="full"
                                boxShadow="0 0 10px rgba(251, 191, 36, 0.5)"
                            />
                        </Flex>

                        {/* Sparkles */}
                        <Box
                            position="absolute"
                            top="15%"
                            left="30%"
                            color="white"
                            fontSize="lg"
                            opacity={0.8}
                        >
                            ✦
                        </Box>
                        <Box
                            position="absolute"
                            top="25%"
                            left="20%"
                            color="white"
                            fontSize="xs"
                            opacity={0.5}
                        >
                            ✦
                        </Box>
                    </Box>
                </Flex>

                {/* Floating Itinerary Card */}
                <Box
                    position="absolute"
                    bottom="20px"
                    left="50%"
                    transform="translateX(-50%)"
                    bg="rgba(255, 255, 255, 0.95)"
                    borderRadius="xl"
                    p={3}
                    display="flex"
                    alignItems="center"
                    gap={3}
                    boxShadow="0 10px 40px rgba(0, 0, 0, 0.3)"
                    maxW="280px"
                >
                    {/* Thumbnail */}
                    <Box
                        w="50px"
                        h="50px"
                        borderRadius="lg"
                        overflow="hidden"
                        flexShrink={0}
                    >
                        <Box
                            w="full"
                            h="full"
                            backgroundImage="url('https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=100&q=80')"
                            backgroundSize="cover"
                            backgroundPosition="center"
                        />
                    </Box>
                    <Flex direction="column" gap={0}>
                        <Text fontSize="sm" fontWeight="600" color="gray.800">
                            Custom 10 Day itinerary
                        </Text>
                        <Text fontSize="xs" color="gray.500">
                            for Bali created for you...
                        </Text>
                    </Flex>
                </Box>
            </Box>

            {/* Sign In Section */}
            <Box
                position="absolute"
                bottom={0}
                left={0}
                right={0}
                bg="linear-gradient(to top, rgba(15, 15, 25, 1) 0%, rgba(15, 15, 25, 0.98) 80%, transparent 100%)"
                pt={8}
                pb={6}
                px={5}
            >
                <Flex direction="column" gap={5} maxW="360px" mx="auto">
                    {/* Header with back button */}
                    <Flex align="center" gap={3}>
                        <Box
                            as="button"
                            onClick={handleBack}
                            color="rgba(255, 255, 255, 0.6)"
                            _hover={{ color: 'white' }}
                            transition="color 0.2s"
                        >
                            <FiArrowLeft size={20} />
                        </Box>
                        <Flex direction="column">
                            <Text fontSize="lg" color="white">
                                Sign in with{' '}
                                <Text as="span" color="#25D366" fontWeight="600">
                                    WhatsApp
                                </Text>
                            </Text>
                            <Text fontSize="sm" color="rgba(255, 255, 255, 0.5)">
                                to plan your next adventure
                            </Text>
                        </Flex>
                    </Flex>

                    {/* Phone Input */}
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
                                    onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ''))}
                                    bg="transparent"
                                    border="none"
                                    color="white"
                                    fontSize="sm"
                                    p={0}
                                    _placeholder={{ color: 'rgba(255, 255, 255, 0.35)' }}
                                    _focus={{ boxShadow: 'none' }}
                                    maxLength={10}
                                />
                            </Flex>

                            {/* Submit Arrow */}
                            <Box
                                as="button"
                                onClick={handleSubmit}
                                color="rgba(255, 255, 255, 0.6)"
                                _hover={{ color: 'white' }}
                                transition="color 0.2s"
                            >
                                <FiArrowRight size={20} />
                            </Box>
                        </Flex>
                    </Box>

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
