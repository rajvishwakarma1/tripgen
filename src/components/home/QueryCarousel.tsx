'use client';

import { useState, useEffect } from 'react';
import { Box, Flex, Text } from '@chakra-ui/react';
import { useRouter } from 'next/navigation';
import { FiPlus } from 'react-icons/fi';
import { SAMPLE_QUERIES } from '@/lib/constants';
import GlassCard from '@/components/ui/GlassCard';
import GradientButton from '@/components/ui/GradientButton';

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
        <Box px={4}>
            <GlassCard>
                <Flex direction="column" gap={4} align="center">
                    <Text
                        fontSize="sm"
                        color="rgba(255, 255, 255, 0.7)"
                        textAlign="center"
                    >
                        Ask custom questions like
                    </Text>

                    {/* Query Display */}
                    <Box
                        minH="60px"
                        display="flex"
                        alignItems="center"
                        justifyContent="center"
                    >
                        <Text
                            fontSize={{ base: 'lg', md: 'xl' }}
                            fontWeight="600"
                            color="white"
                            textAlign="center"
                            key={currentIndex}
                            css={{
                                animation: 'fadeIn 0.5s ease-in-out',
                                '@keyframes fadeIn': {
                                    from: { opacity: 0, transform: 'translateY(10px)' },
                                    to: { opacity: 1, transform: 'translateY(0)' },
                                },
                            }}
                        >
                            {SAMPLE_QUERIES[currentIndex]}
                        </Text>
                    </Box>

                    {/* Pagination Dots */}
                    <Flex gap={2} py={2}>
                        {SAMPLE_QUERIES.map((_, index) => (
                            <Box
                                key={index}
                                w={2}
                                h={2}
                                borderRadius="full"
                                bg={index === currentIndex ? 'white' : 'rgba(255, 255, 255, 0.3)'}
                                cursor="pointer"
                                onClick={() => setCurrentIndex(index)}
                                transition="all 0.2s"
                            />
                        ))}
                    </Flex>

                    {/* CTA Button */}
                    <GradientButton
                        w="full"
                        onClick={() => router.push('/chat')}
                    >
                        <FiPlus style={{ marginRight: '8px' }} />
                        Plan now with TripGen
                    </GradientButton>
                </Flex>
            </GlassCard>
        </Box>
    );
}
