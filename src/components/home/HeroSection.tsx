'use client';

import { Box, Flex, Text } from '@chakra-ui/react';
import { FiUser, FiMessageCircle } from 'react-icons/fi';
import { APP_NAME, APP_TAGLINE } from '@/lib/constants';

export default function HeroSection() {
    return (
        <Box
            position="relative"
            minH="300px"
            overflow="hidden"
        >
            {/* Background Image */}
            <Box
                position="absolute"
                top={0}
                left={0}
                right={0}
                bottom={0}
                backgroundImage="url('https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800')"
                backgroundSize="cover"
                backgroundPosition="center"
                _before={{
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    bg: 'linear-gradient(to bottom, rgba(10, 15, 31, 0.3) 0%, rgba(10, 15, 31, 0.9) 80%, rgba(10, 15, 31, 1) 100%)',
                }}
            />

            {/* Header Icons */}
            <Flex
                position="relative"
                zIndex={1}
                justify="flex-end"
                gap={3}
                p={4}
            >
                <Flex
                    w={10}
                    h={10}
                    bg="rgba(255, 255, 255, 0.1)"
                    backdropFilter="blur(8px)"
                    borderRadius="full"
                    align="center"
                    justify="center"
                    cursor="pointer"
                    _hover={{ bg: 'rgba(255, 255, 255, 0.2)' }}
                >
                    <FiMessageCircle size={20} color="white" />
                </Flex>
                <Flex
                    w={10}
                    h={10}
                    bg="rgba(255, 255, 255, 0.1)"
                    backdropFilter="blur(8px)"
                    borderRadius="full"
                    align="center"
                    justify="center"
                    cursor="pointer"
                    _hover={{ bg: 'rgba(255, 255, 255, 0.2)' }}
                >
                    <FiUser size={20} color="white" />
                </Flex>
            </Flex>

            {/* Title */}
            <Flex
                direction="column"
                position="relative"
                zIndex={1}
                gap={0}
                textAlign="center"
                px={6}
                py={8}
            >
                <Text
                    fontSize={{ base: 'xl', md: '2xl' }}
                    color="rgba(255, 255, 255, 0.7)"
                    fontWeight="400"
                >
                    Plan your next adventure with
                </Text>
                <Text
                    fontSize={{ base: '2xl', md: '3xl' }}
                    fontWeight="700"
                    color="white"
                >
                    {APP_NAME}, {APP_TAGLINE}
                </Text>
            </Flex>
        </Box>
    );
}
