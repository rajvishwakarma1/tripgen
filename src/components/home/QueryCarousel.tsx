'use client';

import { useState, useEffect } from 'react';
import { Box, Flex, Text } from '@chakra-ui/react';
import { useRouter } from 'next/navigation';
import { FiStar } from 'react-icons/fi';
import { SAMPLE_QUERIES, APP_NAME } from '@/lib/constants';

export default function QueryCarousel() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const router = useRouter();

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % SAMPLE_QUERIES.length);
        }, 4000);
        return () => clearInterval(interval);
    }, []);

    return (
        <Box px={4} mt={-8} position="relative" zIndex={2}>
            {/* Glassmorphic Card */}
            <Box
                bg="rgba(255, 255, 255, 0.08)"
                backdropFilter="blur(20px)"
                border="1px solid rgba(255, 255, 255, 0.15)"
                borderRadius="2xl"
                p={5}
                position="relative"
                overflow="hidden"
                boxShadow="0 8px 32px rgba(0, 0, 0, 0.3)"
            >
                {/* Left accent border */}
                <Box
                    position="absolute"
                    left={0}
                    top="20%"
                    bottom="20%"
                    w="3px"
                    bg="linear-gradient(to bottom, transparent, rgba(167, 139, 250, 0.6), transparent)"
                    borderRadius="full"
                />

                <Flex direction="column" gap={4} pl={3}>
                    {/* Label */}
                    <Text
                        fontSize="sm"
                        color="rgba(255, 255, 255, 0.6)"
                    >
                        Ask custom questions like
                    </Text>

                    {/* Query Display */}
                    <Box minH="50px" display="flex" alignItems="center">
                        <Text
                            fontSize={{ base: 'md', md: 'lg' }}
                            fontWeight="500"
                            color="white"
                            lineHeight="1.5"
                            key={currentIndex}
                            css={{
                                animation: 'fadeIn 0.5s ease-out',
                                '@keyframes fadeIn': {
                                    from: { opacity: 0 },
                                    to: { opacity: 1 },
                                },
                            }}
                        >
                            {SAMPLE_QUERIES[currentIndex]}
                        </Text>
                    </Box>

                    {/* Pagination Dots */}
                    <Flex gap={2} justify="center" mt={1}>
                        {SAMPLE_QUERIES.map((_, index) => (
                            <Box
                                key={index}
                                w="6px"
                                h="6px"
                                borderRadius="full"
                                bg={index === currentIndex ? 'white' : 'rgba(255, 255, 255, 0.3)'}
                                cursor="pointer"
                                onClick={() => setCurrentIndex(index)}
                                transition="all 0.2s"
                            />
                        ))}
                    </Flex>

                    {/* CTA Button */}
                    <Box
                        as="button"
                        onClick={() => router.push('/chat')}
                        bg="linear-gradient(135deg, #7c3aed 0%, #a855f7 50%, #7c3aed 100%)"
                        color="white"
                        borderRadius="full"
                        py={4}
                        px={6}
                        fontWeight="600"
                        fontSize="md"
                        display="flex"
                        alignItems="center"
                        justifyContent="center"
                        gap={2}
                        mt={2}
                        boxShadow="0 4px 20px rgba(124, 58, 237, 0.4)"
                        _hover={{
                            transform: 'scale(1.02)',
                            boxShadow: '0 6px 25px rgba(124, 58, 237, 0.5)',
                        }}
                        transition="all 0.2s ease"
                    >
                        <FiStar size={16} />
                        Plan now with {APP_NAME}
                    </Box>
                </Flex>
            </Box>
        </Box>
    );
}
