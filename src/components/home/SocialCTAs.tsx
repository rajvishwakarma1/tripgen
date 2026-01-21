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
        <Box px={4} mt={6}>
            {/* Main Card */}
            <Box
                bg="rgba(255, 255, 255, 0.05)"
                backdropFilter="blur(20px)"
                border="1px solid rgba(255, 255, 255, 0.1)"
                borderRadius="2xl"
                p={5}
            >
                <Flex gap={4} align="flex-start">
                    {/* Left Content */}
                    <Flex direction="column" gap={2} flex={1}>
                        <Text fontSize="lg" fontWeight="600" color="white">
                            Like a travel reel?
                        </Text>
                        <Text fontSize="sm" color="rgba(255, 255, 255, 0.6)" lineHeight="1.5">
                            Share via <Text as="span" fontWeight="600">IG</Text> or{' '}
                            <Text as="span" fontWeight="600">Whatsapp</Text>
                            <br />
                            and we will create a custom itinerary for you
                        </Text>
                    </Flex>

                    {/* Right Buttons */}
                    <Flex direction="column" gap={2}>
                        {/* Instagram Button */}
                        <Box
                            as="button"
                            onClick={handleInstagramClick}
                            bg="rgba(196, 48, 89, 0.15)"
                            border="1px solid rgba(196, 48, 89, 0.3)"
                            color="white"
                            borderRadius="full"
                            px={4}
                            py={2.5}
                            display="flex"
                            alignItems="center"
                            gap={2}
                            fontWeight="500"
                            fontSize="sm"
                            _hover={{
                                bg: 'rgba(196, 48, 89, 0.25)',
                            }}
                            transition="all 0.2s"
                            whiteSpace="nowrap"
                        >
                            <FaInstagram size={16} color="#E1306C" />
                            Via Instagram
                        </Box>

                        {/* WhatsApp Button */}
                        <Box
                            as="button"
                            onClick={handleWhatsAppClick}
                            bg="rgba(37, 211, 102, 0.1)"
                            border="1px solid rgba(37, 211, 102, 0.25)"
                            color="white"
                            borderRadius="full"
                            px={4}
                            py={2.5}
                            display="flex"
                            alignItems="center"
                            gap={2}
                            fontWeight="500"
                            fontSize="sm"
                            _hover={{
                                bg: 'rgba(37, 211, 102, 0.2)',
                            }}
                            transition="all 0.2s"
                            whiteSpace="nowrap"
                        >
                            <FaWhatsapp size={16} color="#25D366" />
                            Via Whatsapp
                        </Box>
                    </Flex>
                </Flex>
            </Box>
        </Box>
    );
}
