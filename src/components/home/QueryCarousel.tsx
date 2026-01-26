'use client';

import { useEffect, useRef } from 'react';
import { Box, Flex, Text } from '@chakra-ui/react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence, useDragControls } from 'framer-motion';
import { FiStar } from 'react-icons/fi';
import { SAMPLE_QUERIES, APP_NAME } from '@/lib/constants';

interface QueryCarouselProps {
    activeIndex?: number;
    onIndexChange?: (index: number) => void;
}

export default function QueryCarousel({ activeIndex = 0, onIndexChange }: QueryCarouselProps) {
    const router = useRouter();
    const dragControls = useDragControls();

    useEffect(() => {
        const interval = setInterval(() => {
            const nextIndex = (activeIndex + 1) % SAMPLE_QUERIES.length;
            onIndexChange?.(nextIndex);
        }, 5000);
        return () => clearInterval(interval);
    }, [activeIndex, onIndexChange]);

    const handleDragEnd = (_: any, info: any) => {
        const threshold = 50;
        if (info.offset.x < -threshold) {
            // Swiped Left - Next
            const nextIndex = (activeIndex + 1) % SAMPLE_QUERIES.length;
            onIndexChange?.(nextIndex);
        } else if (info.offset.x > threshold) {
            // Swiped Right - Prev
            const nextIndex = (activeIndex - 1 + SAMPLE_QUERIES.length) % SAMPLE_QUERIES.length;
            onIndexChange?.(nextIndex);
        }
    };

    return (
        <Box px={4} mt={-8} position="relative" zIndex={2}>
            {/* Stationary Card */}
            <Box
                bg="rgba(255, 255, 255, 0.08)"
                backdropFilter="blur(20px)"
                border="1px solid rgba(255, 255, 255, 0.15)"
                borderRadius="32px"
                p={4}
                position="relative"
                overflow="hidden"
                boxShadow="0 8px 32px rgba(0, 0, 0, 0.3)"
            >
                <Flex direction="column" gap={3} pl={3}>
                    {/* Label */}
                    <Text
                        fontSize="sm"
                        color="rgba(255, 255, 255, 0.6)"
                    >
                        Ask custom questions like
                    </Text>

                    {/* Swipable Query Display */}
                    <Box
                        minH="40px"
                        display="flex"
                        alignItems="center"
                        position="relative"
                        overflow="hidden"
                        cursor="grab"
                        _active={{ cursor: 'grabbing' }}
                    >
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeIndex}
                                drag="x"
                                dragControls={dragControls}
                                dragConstraints={{ left: 0, right: 0 }}
                                onDragEnd={handleDragEnd}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -25 }}
                                transition={{ duration: 0.3, ease: 'easeOut' }}
                                style={{ width: '100%' }}
                            >
                                <Text
                                    fontSize={{ base: 'md', md: 'lg' }}
                                    fontWeight="500"
                                    color="white"
                                    lineHeight="1.5"
                                    userSelect="none"
                                >
                                    {SAMPLE_QUERIES[activeIndex]}
                                </Text>
                            </motion.div>
                        </AnimatePresence>
                    </Box>

                    {/* Pagination Dots */}
                    <Flex gap={2} justify="center" mt={1}>
                        {SAMPLE_QUERIES.map((_, index) => (
                            <Box
                                key={index}
                                w="6px"
                                h="6px"
                                borderRadius="full"
                                bg={index === activeIndex ? 'white' : 'rgba(255, 255, 255, 0.3)'}
                                cursor="pointer"
                                onClick={() => onIndexChange?.(index)}
                                transition="all 0.2s"
                            />
                        ))}
                    </Flex>

                    {/* CTA Section */}
                    <Flex direction="column" align="center" gap={2} mt={2}>
                        <Box
                            as="button"
                            onClick={() => router.push('/chat')}
                            bg="linear-gradient(135deg, #7c3aed 0%, #a855f7 50%, #7c3aed 100%)"
                            color="white"
                            borderRadius="full"
                            py={3}
                            px={8}
                            minW="200px"
                            fontWeight="600"
                            fontSize="md"
                            display="flex"
                            alignItems="center"
                            justifyContent="center"
                            gap={2}
                            boxShadow="0 4px 20px rgba(124, 58, 237, 0.4)"
                            _hover={{
                                transform: 'scale(1.02)',
                                boxShadow: '0 6px 25px rgba(124, 58, 237, 0.5)',
                            }}
                            transition="all 0.2s ease"
                        >
                            Start planning
                        </Box>
                        <Text fontSize="xs" color="rgba(255, 255, 255, 0.5)" fontWeight="500">
                            Free • Takes ~2 minutes • Personalized itineraries
                        </Text>
                    </Flex>
                </Flex>
            </Box>
        </Box>
    );
}
