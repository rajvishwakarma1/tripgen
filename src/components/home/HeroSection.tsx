'use client';

import { Box, Flex, Text, Image } from '@chakra-ui/react';
import { useRouter } from 'next/navigation';
import { FiMessageSquare, FiLogOut, FiUser } from 'react-icons/fi';
import { useAuth } from '@/context/AuthContext';
import { APP_NAME } from '@/lib/constants';

export default function HeroSection() {
    const router = useRouter();
    const { user, logout } = useAuth();

    const handleProfileClick = () => {
        router.push('/profile');
    };

    const handleLogoutClick = async () => {
        await logout();
    };

    return (
        <Box
            position="relative"
            minH="340px"
            overflow="hidden"
        >
            {/* Background Image */}
            <Box
                position="absolute"
                top={0}
                left={0}
                right={0}
                bottom={0}
                backgroundImage="url('https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1200&q=80')"
                backgroundSize="cover"
                backgroundPosition="center"
                _before={{
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    bg: 'linear-gradient(to bottom, rgba(0, 0, 0, 0.3) 0%, rgba(0, 0, 0, 0.6) 60%, #000 100%)',
                }}
            />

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
                    bg="rgba(255, 255, 255, 0.1)"
                    backdropFilter="blur(10px)"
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
                    onClick={user ? handleProfileClick : () => router.push('/bucketlist')}
                    w={10}
                    h={10}
                    bg="rgba(255, 255, 255, 0.1)"
                    backdropFilter="blur(10px)"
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
                        bg="rgba(255, 255, 255, 0.1)"
                        backdropFilter="blur(10px)"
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
                gap={1}
                textAlign="center"
                px={6}
                pt={8}
                pb={12}
            >
                <Text
                    fontSize="md"
                    color="rgba(255, 255, 255, 0.8)"
                    fontWeight="400"
                >
                    Plan your next adventure with
                </Text>
                <Text
                    fontSize={{ base: '2xl', md: '3xl' }}
                    fontWeight="700"
                    lineHeight="1.2"
                    css={{
                        background: 'linear-gradient(to right, #a78bfa, #c4b5fd, #a78bfa)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                    }}
                >
                    {APP_NAME}, your AI travel buddy!
                </Text>
            </Flex>
        </Box>
    );
}
