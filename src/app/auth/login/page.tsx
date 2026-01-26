'use client';

import { useState, useEffect } from 'react';
import { Box, Flex, Text } from '@chakra-ui/react';
import { useRouter } from 'next/navigation';
import { FiX } from 'react-icons/fi';
import { FaInstagram, FaYoutube } from 'react-icons/fa';
import { FcGoogle } from 'react-icons/fc';
import { IoLogoWhatsapp } from 'react-icons/io5';
import { useAuth } from '@/context/AuthContext';
import { APP_NAME } from '@/lib/constants';
import { motion, useMotionValue, useTransform, animate, PanInfo } from 'framer-motion';

// Onboarding slides data
const ONBOARDING_SLIDES = [
    {
        id: 1,
        title: 'Save',
        description: 'Save your favorite travel videos from',
        highlight1: 'Youtube',
        highlight2: 'Insta',
        suffix: 'and create custom itineraries',
        images: [
            'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=400&q=80',
            'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&q=80',
        ],
    },
    {
        id: 2,
        title: 'Plan',
        description: 'Chat with our',
        highlight1: 'AI trip advisor',
        highlight2: 'tailor the perfect plan',
        suffix: 'for your travel adventures',
        images: [
            'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400&q=80',
            'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=400&q=80',
        ],
    },
    {
        id: 3,
        title: 'Book',
        description: 'Book your tickets and hotels seamlessly with',
        highlight1: 'travel partner',
        highlight2: '',
        suffix: 'integrations',
        images: [
            'https://images.unsplash.com/photo-1507272931001-fc06c17e4f43?w=400&q=80',
            'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400&q=80',
        ],
    },
];

export default function LoginPage() {
    const router = useRouter();
    const { user, loading, refreshUser } = useAuth();
    const [currentSlide, setCurrentSlide] = useState(0);

    // Motion values for drag animation
    const x = useMotionValue(0);
    const rotate = useTransform(x, [-200, 200], [-10, 10]);
    const opacity = useTransform(x, [-200, 0, 200], [0, 1, 0]);

    // Redirect authenticated users to home
    useEffect(() => {
        if (!loading && user) {
            router.push('/');
        }
    }, [user, loading, router]);

    // Auto-rotate carousel (pauses on interaction could be added, but keeping simple for now)
    useEffect(() => {
        const interval = setInterval(() => {
            // Only auto-rotate if not currently being dragged/interacted (simplified check)
            if (x.get() === 0) {
                // Animate out
                animate(x, -300, { duration: 0.3 }).then(() => {
                    setCurrentSlide((prev) => (prev + 1) % ONBOARDING_SLIDES.length);
                    x.set(300); // Reset to right side
                    animate(x, 0, { duration: 0.3 }); // Animate in
                });
            }
        }, 4000);
        return () => clearInterval(interval);
    }, [x]); // Added x dependency to ensure we access latest motion value state

    const handleDragEnd = (event: any, info: PanInfo) => {
        const threshold = 100;
        if (info.offset.x < -threshold) {
            // Swipe Left -> Next Slide
            animate(x, -300, { duration: 0.2 }).then(() => {
                setCurrentSlide((prev) => (prev + 1) % ONBOARDING_SLIDES.length);
                x.set(300);
                animate(x, 0, { duration: 0.2 });
            });
        } else if (info.offset.x > threshold) {
            // Swipe Right -> Prev Slide
            animate(x, 300, { duration: 0.2 }).then(() => {
                setCurrentSlide((prev) => (prev - 1 + ONBOARDING_SLIDES.length) % ONBOARDING_SLIDES.length);
                x.set(-300);
                animate(x, 0, { duration: 0.2 });
            });
        } else {
            // Reset if not swiped far enough
            animate(x, 0, { type: "spring", stiffness: 300, damping: 20 });
        }
    };

    const handleWhatsAppSignIn = () => {
        // Navigate to WhatsApp OTP flow
        router.push('/auth/whatsapp');
    };

    const handleGoogleSignIn = async () => {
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
                // Refresh auth context to update profile icon
                await refreshUser();

                if (data.user?.isNewUser) {
                    router.push('/auth/onboarding');
                } else {
                    // Existing user goes to home
                    router.push('/');
                }
            }
        } catch (error) {
            console.error('Google sign in failed:', error);
        }
    };

    const currentSlideData = ONBOARDING_SLIDES[currentSlide];

    return (
        <Box minH="100vh" bg="#0a0a14" position="relative" overflow="hidden">
            {/* Header */}
            <Flex
                justify="space-between"
                align="center"
                px={5}
                pt={8}
                pb={4}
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
            <Box position="relative" h="380px" mt={2} overflow="visible">
                {/* Background glow effect */}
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
                    pointerEvents="none"
                />

                {/* Draggable Area */}
                <motion.div
                    style={{ x, rotate, opacity, cursor: 'grab', height: '100%', touchAction: 'none' }}
                    drag="x"
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.6}
                    onDragEnd={handleDragEnd}
                    whileTap={{ cursor: 'grabbing' }}
                >
                    {/* Stacked Phone Mockups */}
                    <Flex
                        justify="center"
                        align="center"
                        position="relative"
                        h="full"
                        px={6}
                        pointerEvents="none" // Prevent inner elements from interfering with drag
                    >
                        {/* Left Image - Instagram style */}
                        <Box
                            position="absolute"
                            left="2%"
                            transform="rotate(-10deg)"
                            zIndex={1}
                        >
                            <Box
                                w="clamp(120px, 35vw, 160px)"
                                h="clamp(200px, 60vw, 280px)"
                                borderRadius="clamp(20px, 6vw, 28px)"
                                overflow="hidden"
                                boxShadow="0 20px 50px rgba(0, 0, 0, 0.5)"
                                border="3px solid rgba(255, 255, 255, 0.1)"
                                position="relative"
                                bg="#1a1a2e"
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
                                    bottom={4}
                                    left={4}
                                    w={12}
                                    h={12}
                                    borderRadius="xl"
                                    display="flex"
                                    alignItems="center"
                                    justifyContent="center"
                                    bg="linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)"
                                    boxShadow="0 4px 15px rgba(0, 0, 0, 0.3)"
                                >
                                    <FaInstagram size={24} color="white" />
                                </Box>
                            </Box>
                        </Box>

                        {/* Right Image - YouTube style */}
                        <Box
                            position="absolute"
                            right="2%"
                            transform="rotate(6deg)"
                            zIndex={2}
                        >
                            <Box
                                w="clamp(140px, 40vw, 180px)"
                                h="clamp(240px, 70vw, 320px)"
                                borderRadius="clamp(20px, 6vw, 28px)"
                                overflow="hidden"
                                boxShadow="0 25px 60px rgba(0, 0, 0, 0.6)"
                                border="3px solid rgba(255, 255, 255, 0.15)"
                                position="relative"
                                bg="#1a1a2e"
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
                </motion.div>
            </Box>

            {/* Title & Description */}
            <motion.div
                style={{ opacity, x: useTransform(x, [-100, 100], [-20, 20]) }}
            >
                <Flex direction="column" align="center" textAlign="center" px={6} mt={4}>
                    <Text
                        fontSize="3xl"
                        fontWeight="700"
                        color="white"
                        mb={3}
                    >
                        {currentSlideData.title}
                    </Text>
                    <Text
                        color="rgba(255, 255, 255, 0.6)"
                        fontSize="sm"
                        lineHeight="1.6"
                        maxW="300px"
                    >
                        {currentSlideData.description}{' '}
                        <Text as="span" fontWeight="700" color="white">{currentSlideData.highlight1}</Text>
                        {currentSlideData.highlight2 && (
                            <>
                                {' & '}
                                <Text as="span" fontWeight="700" color="white">{currentSlideData.highlight2}</Text>
                            </>
                        )}
                        {currentSlideData.suffix && ` ${currentSlideData.suffix}`}
                    </Text>
                </Flex>
            </motion.div>

            {/* Pagination Dots - Moved outside motion.div to stay static */}
            <Flex justify="center" gap={2} mt={4}>
                {ONBOARDING_SLIDES.map((_, index) => (
                    <Box
                        key={index}
                        w="8px"
                        h="8px"
                        borderRadius="full"
                        bg={index === currentSlide ? 'white' : 'rgba(255, 255, 255, 0.3)'}
                        cursor="pointer"
                        onClick={() => {
                            setCurrentSlide(index);
                            x.set(0);
                        }}
                        transition="all 0.2s"
                    />
                ))}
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
                pointerEvents="auto" // Re-enable clicks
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
    );
}
