'use client';

import { useEffect } from 'react';
import { Box, Flex, Text, Image } from '@chakra-ui/react';
import { useRouter } from 'next/navigation';
import { FiMessageSquare, FiLogOut, FiUser } from 'react-icons/fi';
import { useAuth } from '@/context/AuthContext';
import { APP_NAME, HOME_CAROUSEL_DATA } from '@/lib/constants';
import { motion, AnimatePresence } from 'framer-motion';

interface HeroSectionProps {
    activeIndex: number;
}

export default function HeroSection({ activeIndex }: HeroSectionProps) {
    const router = useRouter();
    const { user, logout } = useAuth();

    const handleProfileClick = () => {
        router.push('/profile');
    };

    const handleLogoutClick = async () => {
        await logout();
    };

    // Preload all carousel images on mount
    useEffect(() => {
        HOME_CAROUSEL_DATA.forEach(data => {
            const img = new (window as any).Image();
            img.src = data.image;
        });
    }, []);

    return (
        <Box
            position="relative"
            minH="340px"
            overflow="hidden"
            bg="black"
        >
            {/* Background Images with Transitions */}
            <AnimatePresence initial={false}>
                <motion.div
                    key={activeIndex}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        zIndex: 0
                    }}
                >
                    <Image
                        src={HOME_CAROUSEL_DATA[activeIndex].image}
                        alt="Travel Background"
                        w="full"
                        h="full"
                        objectFit="cover"
                        loading="eager"
                        decoding="sync"
                    />
                    <Box
                        position="absolute"
                        top={0}
                        left={0}
                        right={0}
                        bottom={0}
                        bg="linear-gradient(to bottom, rgba(0, 0, 0, 0.3) 0%, rgba(0, 0, 0, 0.6) 60%, #000 100%)"
                    />
                </motion.div>
            </AnimatePresence>

            {/* Hidden Pre-renderer to keep images in memory */}
            <Box position="absolute" opacity={0} pointerEvents="none" zIndex={-1}>
                {HOME_CAROUSEL_DATA.map((data, i) => (
                    <Image key={i} src={data.image} alt="preload" />
                ))}
            </Box>

            {/* Header Icons */}
            <Flex
                position="relative"
                zIndex={1}
                justify="flex-end"
                align="center"
                gap={3}
                px={5}
                py={4}
            >
                <Flex
                    as="button"
                    w={10}
                    h={10}
                    bg="rgba(255, 255, 255, 0.05)"
                    backdropFilter="blur(4px)"
                    borderRadius="xl"
                    align="center"
                    justify="center"
                    cursor="pointer"
                    border="1px solid rgba(255, 255, 255, 0.15)"
                    _hover={{
                        bg: 'rgba(255, 255, 255, 0.2)',
                    }}
                    transition="all 0.2s"
                >
                    <FiMessageSquare size={18} color="white" />
                </Flex>

                {/* Profile/Avatar Button */}
                <Flex
                    as="button"
                    onClick={user ? handleProfileClick : () => router.push('/auth/login')}
                    w={10}
                    h={10}
                    bg="rgba(255, 255, 255, 0.05)"
                    backdropFilter="blur(4px)"
                    borderRadius="full"
                    align="center"
                    justify="center"
                    cursor="pointer"
                    border="1px solid rgba(255, 255, 255, 0.15)"
                    overflow="hidden"
                    _hover={{
                        bg: 'rgba(255, 255, 255, 0.2)',
                    }}
                    transition="all 0.2s"
                >
                    {user?.profilePicture ? (
                        <Image
                            src={user.profilePicture}
                            alt={user.name}
                            w="full"
                            h="full"
                            objectFit="cover"
                        />
                    ) : (
                        <FiUser size={18} color="white" />
                    )}
                </Flex>

                {/* Logout Button (only if logged in) */}
                {user && (
                    <Flex
                        as="button"
                        onClick={handleLogoutClick}
                        w={10}
                        h={10}
                        bg="rgba(255, 255, 255, 0.05)"
                        backdropFilter="blur(4px)"
                        borderRadius="xl"
                        align="center"
                        justify="center"
                        cursor="pointer"
                        border="1px solid rgba(255, 255, 255, 0.15)"
                        _hover={{
                            bg: 'rgba(255, 255, 255, 0.2)',
                        }}
                        transition="all 0.2s"
                    >
                        <FiLogOut size={18} color="white" />
                    </Flex>
                )}
            </Flex>

            {/* Title */}
            <Flex
                direction="column"
                position="relative"
                zIndex={1}
                gap={2}
                textAlign="center"
                px={6}
                pt={8}
                pb={12}
            >
                <Text
                    fontSize={{ base: '2xl', md: '3xl' }}
                    fontWeight="700"
                    lineHeight="1.2"
                    color="white"
                >
                    Plan your next adventure with{' '}
                    <Box
                        as="span"
                        css={{
                            background: 'linear-gradient(to right, #a78bfa, #c4b5fd, #a78bfa)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                        }}
                    >
                        {APP_NAME}
                    </Box>
                </Text>
                <Text
                    fontSize="md"
                    color="rgba(255, 255, 255, 0.6)"
                    fontWeight="400"
                    letterSpacing="0.02em"
                >
                    Your AI travel buddy
                </Text>
            </Flex>
        </Box>
    );
}
