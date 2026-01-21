'use client';

import { useState, useEffect } from 'react';
import { Box, Flex, Text } from '@chakra-ui/react';
import { useRouter } from 'next/navigation';
import { FiArrowRight } from 'react-icons/fi';
import { SAMPLE_QUERIES } from '@/lib/constants';

export default function QueryCarousel() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const router = useRouter();

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % SAMPLE_QUERIES.length);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    return (
        <Box px={5}>
            {/* Card */}
            <Box
                bg="rgba(255, 255, 255, 0.03)"
                backdropFilter="blur(20px)"
                border="1px solid rgba(255, 255, 255, 0.06)"
                borderRadius="2xl"
                p={6}
                position="relative"
                overflow="hidden"
            >
                {/* Subtle gradient accent */}
                <Box
                    position="absolute"
                    top="-50%"
                    right="-20%"
                    w="200px"
                    h="200px"
                    bg="radial-gradient(circle, rgba(139, 92, 246, 0.08) 0%, transparent 70%)"
                    pointerEvents="none"
                />

                <Flex direction="column" gap={5} position="relative">
                    {/* Label */}
                    <Text
                        fontSize="xs"
                        color="rgba(255, 255, 255, 0.4)"
                        textTransform="uppercase"
                        letterSpacing="0.1em"
                        fontWeight="500"
                    >
                        Try asking
                    </Text>

                    {/* Query Display */}
                    <Box minH="56px" display="flex" alignItems="center">
                        <Text
                            fontSize={{ base: 'lg', md: 'xl' }}
                            fontWeight="500"
                            color="rgba(255, 255, 255, 0.95)"
                            lineHeight="1.4"
                            key={currentIndex}
                            css={{
                                animation: 'fadeInUp 0.4s ease-out',
                            }}
                        >
                            &ldquo;{SAMPLE_QUERIES[currentIndex]}&rdquo;
                        </Text>
                    </Box>

                    {/* Pagination Dots */}
                    <Flex gap={2} justify="center">
                        {SAMPLE_QUERIES.map((_, index) => (
                            <Box
                                key={index}
                                w={index === currentIndex ? '20px' : '6px'}
                                h="6px"
                                borderRadius="full"
                                bg={index === currentIndex ? 'rgba(139, 92, 246, 0.8)' : 'rgba(255, 255, 255, 0.15)'}
                                cursor="pointer"
                                onClick={() => setCurrentIndex(index)}
                                transition="all 0.3s ease"
                            />
                        ))}
                    </Flex>

                    {/* CTA Button */}
                    <Box
                        as="button"
                        onClick={() => router.push('/chat')}
                        bg="linear-gradient(135deg, rgba(139, 92, 246, 0.9) 0%, rgba(99, 102, 241, 0.9) 100%)"
                        color="white"
                        borderRadius="xl"
                        py={4}
                        px={6}
                        fontWeight="500"
                        fontSize="md"
                        display="flex"
                        alignItems="center"
                        justifyContent="center"
                        gap={2}
                        mt={2}
                        border="1px solid rgba(255, 255, 255, 0.1)"
                        _hover={{
                            transform: 'translateY(-1px)',
                            boxShadow: '0 8px 30px rgba(139, 92, 246, 0.25)',
                        }}
                        transition="all 0.2s ease"
                    >
                        Start planning
                        <FiArrowRight size={16} />
                    </Box>
                </Flex>
            </Box>
        </Box>
    );
}
