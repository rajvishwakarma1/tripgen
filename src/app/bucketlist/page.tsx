'use client';

import { useState, useEffect } from 'react';
import { Box, Flex, Text } from '@chakra-ui/react';
import { useRouter } from 'next/navigation';
import { FiArrowRight, FiX } from 'react-icons/fi';
import { FaWhatsapp, FaApple, FaInstagram, FaYoutube } from 'react-icons/fa';
import { FcGoogle } from 'react-icons/fc';
import { IoLogoWhatsapp } from 'react-icons/io5';
import { useAuth } from '@/context/AuthContext';
import { APP_NAME } from '@/lib/constants';
import PageTransition from '@/components/layout/PageTransition';

// Onboarding slides data
const ONBOARDING_SLIDES = [
    {
        id: 1,
        title: 'Save',
        description: 'Save your favorite travel videos on YouTube & Insta',
        images: [
            'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=400&q=80',
            'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&q=80',
        ],
    },
    {
        id: 2,
        title: 'Plan',
        description: 'Chat with our AI trip advisor to tailor the perfect plan for your travel adventures',
        images: [
            'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400&q=80',
            'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=400&q=80',
        ],
    },
    {
        id: 3,
        title: 'Book',
        description: 'Book your tickets and hotels seamlessly with travel partner integrations',
        images: [
            'https://images.unsplash.com/photo-1507272931001-fc06c17e4f43?w=400&q=80',
            'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400&q=80',
        ],
    },
];

export default function BucketlistPage() {
    const router = useRouter();
    const { user, loading } = useAuth();
    const [currentSlide, setCurrentSlide] = useState(0);

    // Redirect authenticated users to my-bucketlist
    useEffect(() => {
        if (!loading && user) {
            router.push('/my-bucketlist');
        }
    }, [user, loading, router]);

    // Auto-rotate carousel
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % ONBOARDING_SLIDES.length);
        }, 4000);
        return () => clearInterval(interval);
    }, []);

    const handleWhatsAppSignIn = () => {
        // Navigate to WhatsApp OTP flow
        router.push('/auth/whatsapp');
    };

    const handleGoogleSignIn = async () => {
        // For now, simulate Google login with mock data
        // TODO: Implement actual Google OAuth popup
        try {
            const response = await fetch('/api/auth/google', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    email: 'user@gmail.com',
                    name: 'Google User',
                }),
            });

            if (response.ok) {
                const data = await response.json();
                if (data.user?.isNewUser) {
                    router.push('/auth/onboarding');
                } else {
                    router.push('/my-bucketlist');
                }
            }
        } catch (error) {
            console.error('Google sign in failed:', error);
        }
    };

    const handleAppleSignIn = async () => {
        // For now, simulate Apple login with mock data
        // TODO: Implement actual Apple Sign-in
        try {
            const response = await fetch('/api/auth/apple', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    email: 'user@icloud.com',
                    name: 'Apple User',
                }),
            });

            if (response.ok) {
                const data = await response.json();
                if (data.user?.isNewUser) {
                    router.push('/auth/onboarding');
                } else {
                    router.push('/my-bucketlist');
                }
            }
        } catch (error) {
            console.error('Apple sign in failed:', error);
        }
    };

    const currentSlideData = ONBOARDING_SLIDES[currentSlide];

    return (
        <PageTransition>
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

                {/* Image Carousel Section */}
                <Box position="relative" h="280px" mt={2}>
                    {/* Background glow effect */}
                    <Box
                        position="absolute"
                        top="50%"
                        left="50%"
                        transform="translate(-50%, -50%)"
                        w="300px"
                        h="300px"
                        bg="radial-gradient(circle, rgba(139, 92, 246, 0.2) 0%, transparent 70%)"
                        borderRadius="full"
                        filter="blur(40px)"
                    />

                    {/* Stacked Phone Mockups */}
                    <Flex
                        justify="center"
                        align="center"
                        position="relative"
                        h="full"
                        px={6}
                    >
                        {/* Left Image - Instagram style */}
                        <Box
                            position="absolute"
                            left="15%"
                            transform="rotate(-8deg)"
                            zIndex={1}
                        >
                            <Box
                                w="140px"
                                h="200px"
                                borderRadius="2xl"
                                overflow="hidden"
                                boxShadow="0 20px 50px rgba(0, 0, 0, 0.5)"
                                border="3px solid rgba(255, 255, 255, 0.1)"
                                position="relative"
                            >
                                <Box
                                    w="full"
                                    h="full"
                                    backgroundImage={`url('${currentSlideData.images[0]}')`}
                                    backgroundSize="cover"
                                    backgroundPosition="center"
                                />
                                {/* Instagram icon overlay */}
                                <Box
                                    position="absolute"
                                    bottom={3}
                                    left={3}
                                    w={10}
                                    h={10}
                                    borderRadius="xl"
                                    display="flex"
                                    alignItems="center"
                                    justifyContent="center"
                                    bg="linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)"
                                    boxShadow="0 4px 15px rgba(0, 0, 0, 0.3)"
                                >
                                    <FaInstagram size={20} color="white" />
                                </Box>
                            </Box>
                        </Box>

                        {/* Right Image - YouTube style */}
                        <Box
                            position="absolute"
                            right="15%"
                            transform="rotate(5deg)"
                            zIndex={2}
                        >
                            <Box
                                w="160px"
                                h="220px"
                                borderRadius="2xl"
                                overflow="hidden"
                                boxShadow="0 25px 60px rgba(0, 0, 0, 0.6)"
                                border="3px solid rgba(255, 255, 255, 0.15)"
                                position="relative"
                            >
                                <Box
                                    w="full"
                                    h="full"
                                    backgroundImage={`url('${currentSlideData.images[1]}')`}
                                    backgroundSize="cover"
                                    backgroundPosition="center"
                                />
                                {/* Video controls overlay */}
                                <Box
                                    position="absolute"
                                    top={0}
                                    left={0}
                                    right={0}
                                    p={2}
                                    bg="linear-gradient(to bottom, rgba(0,0,0,0.5), transparent)"
                                >
                                    <Flex gap={1} align="center">
                                        <Box w={2} h={2} bg="white" borderRadius="full" opacity={0.8} />
                                        <Box flex={1} h={1} bg="rgba(255,255,255,0.3)" borderRadius="full">
                                            <Box w="40%" h="full" bg="red.500" borderRadius="full" />
                                        </Box>
                                    </Flex>
                                </Box>
                                {/* Category tabs */}
                                <Box
                                    position="absolute"
                                    bottom={0}
                                    left={0}
                                    right={0}
                                    p={2}
                                    bg="linear-gradient(to top, rgba(0,0,0,0.8), transparent)"
                                >
                                    <Flex gap={1} mb={2} overflow="hidden">
                                        {['All', 'Travel', 'Vacations', 'Related'].map((tab, i) => (
                                            <Box
                                                key={tab}
                                                bg={i === 0 ? 'white' : 'rgba(255,255,255,0.2)'}
                                                color={i === 0 ? 'black' : 'white'}
                                                px={2}
                                                py={0.5}
                                                borderRadius="full"
                                                fontSize="6px"
                                                fontWeight="500"
                                                whiteSpace="nowrap"
                                            >
                                                {tab}
                                            </Box>
                                        ))}
                                    </Flex>
                                    <Flex align="center" gap={2}>
                                        <Box
                                            w={6}
                                            h={6}
                                            bg="red.600"
                                            borderRadius="md"
                                            display="flex"
                                            alignItems="center"
                                            justifyContent="center"
                                        >
                                            <FaYoutube size={12} color="white" />
                                        </Box>
                                        <Text color="white" fontSize="7px" fontWeight="500">
                                            10 Day Itinerary in Japan
                                        </Text>
                                    </Flex>
                                </Box>
                            </Box>
                        </Box>
                    </Flex>
                </Box>

                {/* Title & Description */}
                <Flex direction="column" align="center" textAlign="center" px={6} mt={4}>
                    <Text
                        fontSize="3xl"
                        fontWeight="700"
                        color="white"
                        mb={3}
                        key={currentSlide}
                        css={{
                            animation: 'fadeIn 0.5s ease-out',
                            '@keyframes fadeIn': {
                                from: { opacity: 0, transform: 'translateY(10px)' },
                                to: { opacity: 1, transform: 'translateY(0)' },
                            },
                        }}
                    >
                        {currentSlideData.title}
                    </Text>
                    <Text
                        color="rgba(255, 255, 255, 0.6)"
                        fontSize="sm"
                        lineHeight="1.6"
                        maxW="280px"
                    >
                        Chat with our <Text as="span" fontWeight="600" color="white">AI trip advisor</Text> to{' '}
                        <Text as="span" fontWeight="600" color="white">tailor the perfect plan</Text> for your travel adventures
                    </Text>

                    {/* Pagination Dots */}
                    <Flex gap={2} mt={4}>
                        {ONBOARDING_SLIDES.map((_, index) => (
                            <Box
                                key={index}
                                w="8px"
                                h="8px"
                                borderRadius="full"
                                bg={index === currentSlide ? 'white' : 'rgba(255, 255, 255, 0.3)'}
                                cursor="pointer"
                                onClick={() => setCurrentSlide(index)}
                                transition="all 0.2s"
                            />
                        ))}
                    </Flex>
                </Flex>

                {/* Sign In Section */}
                <Box
                    position="absolute"
                    bottom={0}
                    left={0}
                    right={0}
                    bg="linear-gradient(to top, rgba(20, 20, 35, 1) 0%, rgba(20, 20, 35, 0.95) 80%, transparent 100%)"
                    pt={10}
                    pb={6}
                    px={5}
                >
                    <Flex direction="column" gap={4} maxW="360px" mx="auto">
                        {/* Sign in heading */}
                        <Text fontSize="md" color="white" textAlign="center">
                            <Text as="span" fontWeight="600">Sign in</Text>{' '}
                            <Text as="span" color="rgba(255, 255, 255, 0.6)">to plan your next adventure</Text>
                        </Text>

                        {/* WhatsApp & Google Buttons Row */}
                        <Flex gap={3}>
                            {/* WhatsApp */}
                            <Box
                                as="button"
                                onClick={handleWhatsAppSignIn}
                                flex={1}
                                bg="rgba(255, 255, 255, 0.04)"
                                border="1px solid rgba(255, 255, 255, 0.08)"
                                borderRadius="xl"
                                p={3}
                                display="flex"
                                flexDirection="column"
                                alignItems="center"
                                gap={2}
                                _hover={{ bg: 'rgba(255, 255, 255, 0.08)' }}
                                transition="all 0.2s"
                            >
                                <Box
                                    w={10}
                                    h={10}
                                    bg="#25D366"
                                    borderRadius="full"
                                    display="flex"
                                    alignItems="center"
                                    justifyContent="center"
                                >
                                    <IoLogoWhatsapp size={24} color="white" />
                                </Box>
                                <Flex direction="column" align="center">
                                    <Text fontSize="xs" color="rgba(255, 255, 255, 0.5)">With</Text>
                                    <Text fontSize="sm" fontWeight="600" color="white">WhatsApp</Text>
                                </Flex>
                            </Box>

                            {/* Google */}
                            <Box
                                as="button"
                                onClick={handleGoogleSignIn}
                                flex={1}
                                bg="rgba(255, 255, 255, 0.04)"
                                border="1px solid rgba(255, 255, 255, 0.08)"
                                borderRadius="xl"
                                p={3}
                                display="flex"
                                flexDirection="column"
                                alignItems="center"
                                gap={2}
                                _hover={{ bg: 'rgba(255, 255, 255, 0.08)' }}
                                transition="all 0.2s"
                            >
                                <Box
                                    w={10}
                                    h={10}
                                    bg="white"
                                    borderRadius="full"
                                    display="flex"
                                    alignItems="center"
                                    justifyContent="center"
                                >
                                    <FcGoogle size={24} />
                                </Box>
                                <Flex direction="column" align="center">
                                    <Text fontSize="xs" color="rgba(255, 255, 255, 0.5)">With</Text>
                                    <Text fontSize="sm" fontWeight="600" color="white">Google</Text>
                                </Flex>
                            </Box>
                        </Flex>

                        {/* Apple - Hidden for now, keeping code for future use */}
                        {/* <Box
                        as="button"
                        onClick={handleAppleSignIn}
                        bg="rgba(255, 255, 255, 0.04)"
                        border="1px solid rgba(255, 255, 255, 0.08)"
                        borderRadius="xl"
                        p={3}
                        display="flex"
                        flexDirection="column"
                        alignItems="center"
                        gap={2}
                        _hover={{ bg: 'rgba(255, 255, 255, 0.08)' }}
                        transition="all 0.2s"
                    >
                        <Box
                            w={10}
                            h={10}
                            bg="white"
                            borderRadius="full"
                            display="flex"
                            alignItems="center"
                            justifyContent="center"
                        >
                            <FaApple size={22} color="black" />
                        </Box>
                        <Flex direction="column" align="center">
                            <Text fontSize="xs" color="rgba(255, 255, 255, 0.5)">With</Text>
                            <Text fontSize="sm" fontWeight="600" color="white">Apple</Text>
                        </Flex>
                    </Box> */}

                        {/* Terms of Service */}
                        <Text
                            fontSize="xs"
                            color="rgba(139, 92, 246, 0.7)"
                            textAlign="center"
                            mt={2}
                        >
                            By continuing, you agree to our{' '}
                            <Text as="span" textDecoration="underline" cursor="pointer">
                                Terms of Service
                            </Text>
                        </Text>
                    </Flex>
                </Box>
            </Box>
        </PageTransition>
    );
}
