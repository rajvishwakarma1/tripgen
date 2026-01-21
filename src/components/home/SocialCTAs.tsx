'use client';

import { useState } from 'react';
import { Box, Flex, Text, Input } from '@chakra-ui/react';
import { FaInstagram, FaWhatsapp } from 'react-icons/fa';
import { FiArrowRight } from 'react-icons/fi';
import { INSTAGRAM_PAGE, WHATSAPP_NUMBER } from '@/lib/constants';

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
        <Box px={5} mt={5}>
            <Box
                bg="rgba(255, 255, 255, 0.02)"
                backdropFilter="blur(20px)"
                border="1px solid rgba(255, 255, 255, 0.05)"
                borderRadius="2xl"
                p={5}
            >
                <Flex direction="column" gap={5}>
                    {/* Header */}
                    <Flex direction="column" gap={1}>
                        <Text fontSize="md" fontWeight="500" color="rgba(255, 255, 255, 0.95)">
                            Have a travel reel?
                        </Text>
                        <Text fontSize="sm" color="rgba(255, 255, 255, 0.45)">
                            Share it and we&apos;ll create your itinerary
                        </Text>
                    </Flex>

                    {/* Social Buttons */}
                    <Flex gap={3}>
                        {/* Instagram */}
                        <Box
                            as="button"
                            onClick={handleInstagramClick}
                            flex="1"
                            bg="rgba(255, 255, 255, 0.04)"
                            border="1px solid rgba(255, 255, 255, 0.06)"
                            color="white"
                            borderRadius="xl"
                            py={3}
                            display="flex"
                            alignItems="center"
                            justifyContent="center"
                            gap={2}
                            fontWeight="500"
                            fontSize="sm"
                            _hover={{
                                bg: 'rgba(255, 255, 255, 0.08)',
                                borderColor: 'rgba(255, 255, 255, 0.1)',
                            }}
                            transition="all 0.2s ease"
                        >
                            <Box
                                as="span"
                                color="#E1306C"
                            >
                                <FaInstagram size={18} />
                            </Box>
                            Instagram
                        </Box>

                        {/* WhatsApp */}
                        <Box
                            as="button"
                            onClick={handleWhatsAppClick}
                            flex="1"
                            bg="rgba(255, 255, 255, 0.04)"
                            border="1px solid rgba(255, 255, 255, 0.06)"
                            color="white"
                            borderRadius="xl"
                            py={3}
                            display="flex"
                            alignItems="center"
                            justifyContent="center"
                            gap={2}
                            fontWeight="500"
                            fontSize="sm"
                            _hover={{
                                bg: 'rgba(255, 255, 255, 0.08)',
                                borderColor: 'rgba(255, 255, 255, 0.1)',
                            }}
                            transition="all 0.2s ease"
                        >
                            <Box
                                as="span"
                                color="#25D366"
                            >
                                <FaWhatsapp size={18} />
                            </Box>
                            WhatsApp
                        </Box>
                    </Flex>

                    {/* Divider */}
                    <Flex align="center" gap={3}>
                        <Box flex={1} h="1px" bg="rgba(255, 255, 255, 0.06)" />
                        <Text fontSize="xs" color="rgba(255, 255, 255, 0.3)">
                            or paste link
                        </Text>
                        <Box flex={1} h="1px" bg="rgba(255, 255, 255, 0.06)" />
                    </Flex>

                    {/* Input */}
                    <Box position="relative">
                        <Input
                            placeholder="Paste reel or video link..."
                            value={reelLink}
                            onChange={(e) => setReelLink(e.target.value)}
                            bg="rgba(255, 255, 255, 0.03)"
                            border="1px solid rgba(255, 255, 255, 0.06)"
                            borderRadius="xl"
                            color="white"
                            fontSize="sm"
                            py={5}
                            _placeholder={{ color: 'rgba(255, 255, 255, 0.3)' }}
                            _focus={{
                                borderColor: 'rgba(139, 92, 246, 0.5)',
                                boxShadow: '0 0 0 1px rgba(139, 92, 246, 0.2)',
                            }}
                            pr="48px"
                        />
                        <Box
                            position="absolute"
                            right={2}
                            top="50%"
                            transform="translateY(-50%)"
                            as="button"
                            onClick={handleReelSubmit}
                            bg="rgba(139, 92, 246, 0.8)"
                            color="white"
                            borderRadius="lg"
                            w={8}
                            h={8}
                            display="flex"
                            alignItems="center"
                            justifyContent="center"
                            cursor="pointer"
                            _hover={{ bg: 'rgba(139, 92, 246, 1)' }}
                            transition="all 0.2s ease"
                        >
                            <FiArrowRight size={14} />
                        </Box>
                    </Box>
                </Flex>
            </Box>
        </Box>
    );
}
