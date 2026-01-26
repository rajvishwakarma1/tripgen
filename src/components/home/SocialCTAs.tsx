'use client';

import { useState } from 'react';
import { Box, Flex, Text, Input } from '@chakra-ui/react';
import { FaInstagram, FaWhatsapp } from 'react-icons/fa';
import { FiArrowRight } from 'react-icons/fi';
import { INSTAGRAM_PAGE, WHATSAPP_NUMBER } from '@/lib/constants';
import { motion } from 'framer-motion';

export default function SocialCTAs() {
    const [reelLink, setReelLink] = useState('');

    const handleInstagramClick = () => {
        window.open(INSTAGRAM_PAGE, '_blank');
    };

    const handleWhatsAppClick = () => {
        const message = encodeURIComponent('Hi! I want to share a travel reel for itinerary planning.');
        window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
    };

    const handleReelSubmit = () => {
        if (!reelLink) {
            alert('Please enter a reel link');
            return;
        }
        alert('Processing your reel...');
        console.log('Processing reel:', reelLink);
    };

    return (
        <Box px={4} mt={6} mb={10}>
            {/* Main Card */}
            <Box
                bg="#111115"
                border="1px solid rgba(255, 255, 255, 0.08)"
                borderRadius="32px"
                p={{ base: 6, md: 8 }}
                position="relative"
                overflow="hidden"
            >
                {/* Background Pattern (Simulating the map/grid from the image) */}
                <Box
                    position="absolute"
                    top={0}
                    right={0}
                    w="100%"
                    h="100%"
                    backgroundImage="radial-gradient(circle at 2px 2px, rgba(255,255,255,0.02) 1px, transparent 0)"
                    backgroundSize="24px 24px"
                    pointerEvents="none"
                    opacity={0.5}
                />
                <Box
                    position="absolute"
                    top={0}
                    right={0}
                    w="100%"
                    h="100%"
                    bg="radial-gradient(circle at top right, rgba(139, 92, 246, 0.08) 0%, transparent 70%)"
                    pointerEvents="none"
                />

                <Flex
                    direction={{ base: 'column', md: 'row' }}
                    gap={{ base: 6, md: 4 }}
                    align={{ base: 'stretch', md: 'center' }}
                    justify="space-between"
                    position="relative"
                    zIndex={1}
                >
                    {/* Left Content */}
                    <Flex direction="column" gap={2} flex={1}>
                        <Text fontSize={{ base: "xl", md: "xl" }} fontWeight="700" color="white" letterSpacing="-0.02em">
                            Like a travel reel?
                        </Text>
                        <Text fontSize={{ base: "sm", md: "sm" }} color="rgba(255, 255, 255, 0.6)" lineHeight="1.5">
                            Share via <Text as="span" fontWeight="800" color="white">IG</Text> or{' '}
                            <Text as="span" fontWeight="800" color="white">WhatsApp</Text> and we will create a custom itinerary for you
                        </Text>
                    </Flex>

                    {/* Right Buttons - Horizontal Row */}
                    <Flex direction="row" gap={{ base: 2, md: 3 }} w={{ base: 'full', md: 'auto' }}>
                        {/* Instagram Button */}
                        <motion.div
                            style={{ flex: 1 }}
                            whileTap={{ scale: 0.97 }}
                            transition={{ duration: 0.15 }}
                        >
                            <Box
                                as="button"
                                onClick={handleInstagramClick}
                                bg="rgba(196, 48, 89, 0.1)"
                                border="1px solid rgba(196, 48, 89, 0.2)"
                                color="white"
                                borderRadius="full"
                                flex={1}
                                px={{ base: 2, md: 4 }}
                                py={2.5}
                                display="flex"
                                alignItems="center"
                                justifyContent="center"
                                gap={1.5}
                                fontWeight="600"
                                fontSize={{ base: "xs", md: "sm" }}
                                whiteSpace="nowrap"
                                _hover={{
                                    bg: 'rgba(196, 48, 89, 0.15)',
                                    borderColor: 'rgba(196, 48, 89, 0.4)',
                                }}
                                transition="all 0.2s"
                            >
                                <Box
                                    w={{ base: 5, md: 6 }} h={{ base: 5, md: 6 }}
                                    borderRadius="full"
                                    display="flex"
                                    alignItems="center"
                                    justifyContent="center"
                                    bg="white"
                                    overflow="hidden"
                                    flexShrink={0}
                                >
                                    <FaInstagram size={12} color="#E1306C" />
                                </Box>
                                Via Instagram
                            </Box>
                        </motion.div>

                        {/* WhatsApp Button */}
                        <motion.div
                            style={{ flex: 1 }}
                            whileTap={{ scale: 0.97 }}
                            transition={{ duration: 0.15 }}
                        >
                            <Box
                                as="button"
                                onClick={handleWhatsAppClick}
                                bg="rgba(37, 211, 102, 0.05)"
                                border="1px solid rgba(37, 211, 102, 0.15)"
                                color="white"
                                borderRadius="full"
                                flex={1}
                                px={{ base: 2, md: 4 }}
                                py={2.5}
                                display="flex"
                                alignItems="center"
                                justifyContent="center"
                                gap={1.5}
                                fontWeight="600"
                                fontSize={{ base: "xs", md: "sm" }}
                                whiteSpace="nowrap"
                                _hover={{
                                    bg: 'rgba(37, 211, 102, 0.1)',
                                    borderColor: 'rgba(37, 211, 102, 0.35)',
                                }}
                                transition="all 0.2s"
                            >
                                <Box
                                    w={{ base: 5, md: 6 }} h={{ base: 5, md: 6 }}
                                    borderRadius="full"
                                    display="flex"
                                    alignItems="center"
                                    justifyContent="center"
                                    bg="#25D366"
                                    flexShrink={0}
                                >
                                    <FaWhatsapp size={12} color="white" />
                                </Box>
                                Via WhatsApp
                            </Box>
                        </motion.div>
                    </Flex>
                </Flex>
            </Box>
        </Box>
    );
}
