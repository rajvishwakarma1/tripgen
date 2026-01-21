'use client';

import { Box, Flex, Text } from '@chakra-ui/react';
import { FiUser } from 'react-icons/fi';
import { APP_NAME } from '@/lib/constants';

export default function HeroSection() {
    return (
        <Box
            position="relative"
            minH="320px"
            overflow="hidden"
        >
            {/* Background Image with refined overlay */}
            <Box
                position="absolute"
                top={0}
                left={0}
                right={0}
                bottom={0}
                backgroundImage="url('https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1200&q=80')"
                backgroundSize="cover"
                backgroundPosition="center"
                filter="saturate(0.9)"
                _before={{
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    bg: 'linear-gradient(to bottom, rgba(12, 12, 29, 0.4) 0%, rgba(12, 12, 29, 0.85) 70%, rgba(12, 12, 29, 1) 100%)',
                }}
            />

            {/* Header */}
            <Flex
                position="relative"
                zIndex={1}
                justify="space-between"
                align="center"
                px={5}
                py={4}
            >
                {/* Logo */}
                <Text
                    fontSize="lg"
                    fontWeight="700"
                    color="white"
                    letterSpacing="-0.02em"
                >
                    {APP_NAME}
                </Text>

                {/* Profile */}
                <Flex
                    w={9}
                    h={9}
                    bg="rgba(255, 255, 255, 0.08)"
                    backdropFilter="blur(12px)"
                    borderRadius="full"
                    align="center"
                    justify="center"
                    cursor="pointer"
                    border="1px solid rgba(255, 255, 255, 0.08)"
                    _hover={{ bg: 'rgba(255, 255, 255, 0.12)' }}
                    transition="all 0.2s ease"
                >
                    <FiUser size={16} color="rgba(255, 255, 255, 0.9)" />
                </Flex>
            </Flex>

            {/* Title */}
            <Flex
                direction="column"
                position="relative"
                zIndex={1}
                gap={2}
                textAlign="center"
                px={6}
                pt={6}
                pb={10}
            >
                <Text
                    fontSize={{ base: 'md', md: 'lg' }}
                    color="rgba(255, 255, 255, 0.6)"
                    fontWeight="400"
                    letterSpacing="0.01em"
                >
                    Plan your next adventure with
                </Text>
                <Text
                    fontSize={{ base: '2xl', md: '3xl' }}
                    fontWeight="600"
                    color="white"
                    letterSpacing="-0.02em"
                    lineHeight="1.2"
                >
                    {APP_NAME}, your AI travel buddy
                </Text>
            </Flex>
        </Box>
    );
}
