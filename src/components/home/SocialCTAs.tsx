'use client';

import { useState } from 'react';
import { Box, Flex, Text, Input } from '@chakra-ui/react';
import { FaInstagram, FaWhatsapp } from 'react-icons/fa';
import { FiArrowRight } from 'react-icons/fi';
import GlassCard from '@/components/ui/GlassCard';
import { INSTAGRAM_PAGE, WHATSAPP_NUMBER } from '@/lib/constants';

export default function SocialCTAs() {
    const [reelLink, setReelLink] = useState('');

    const handleInstagramClick = () => {
        window.open(INSTAGRAM_PAGE, '_blank');
    };

    const handleWhatsAppClick = () => {
        // Opens WhatsApp with pre-filled message
        const message = encodeURIComponent('Hi! I want to share a travel reel for itinerary planning.');
        window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
    };

    const handleReelSubmit = () => {
        if (!reelLink) {
            alert('Please enter a reel link');
            return;
        }

        if (!reelLink.includes('instagram.com') && !reelLink.includes('youtube.com') && !reelLink.includes('tiktok.com')) {
            alert('Please enter a valid video URL (Instagram, YouTube, or TikTok)');
            return;
        }

        alert('Processing your reel... We\'ll create a custom itinerary!');
        console.log('Processing reel:', reelLink);
    };

    return (
        <Box px={4} mt={4}>
            <GlassCard>
                <Flex direction="column" gap={4}>
                    {/* Header */}
                    <Flex direction="column" gap={1}>
                        <Text fontSize="lg" fontWeight="600" color="white">
                            Like a travel reel?
                        </Text>
                        <Text fontSize="sm" color="rgba(255, 255, 255, 0.7)">
                            Share via IG or Whatsapp and we&apos;ll create a custom itinerary for you
                        </Text>
                    </Flex>

                    {/* Social Buttons Row */}
                    <Flex gap={3} wrap="wrap">
                        {/* Instagram Button */}
                        <Box
                            as="button"
                            onClick={handleInstagramClick}
                            bg="linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)"
                            color="white"
                            borderRadius="full"
                            px={5}
                            py={3}
                            display="flex"
                            alignItems="center"
                            gap={2}
                            fontWeight="600"
                            fontSize="sm"
                            _hover={{ transform: 'scale(1.05)' }}
                            transition="all 0.2s"
                            flex="1"
                            justifyContent="center"
                            minW="140px"
                        >
                            <FaInstagram size={18} />
                            Via Instagram
                        </Box>

                        {/* WhatsApp Button */}
                        <Box
                            as="button"
                            onClick={handleWhatsAppClick}
                            bg="#25D366"
                            color="white"
                            borderRadius="full"
                            px={5}
                            py={3}
                            display="flex"
                            alignItems="center"
                            gap={2}
                            fontWeight="600"
                            fontSize="sm"
                            _hover={{ transform: 'scale(1.05)', bg: '#20bd5a' }}
                            transition="all 0.2s"
                            flex="1"
                            justifyContent="center"
                            minW="140px"
                        >
                            <FaWhatsapp size={18} />
                            Via Whatsapp
                        </Box>
                    </Flex>

                    {/* Divider with OR */}
                    <Flex align="center">
                        <Box flex={1} h="1px" bg="rgba(255, 255, 255, 0.1)" />
                        <Text fontSize="xs" color="rgba(255, 255, 255, 0.5)" px={3}>
                            OR paste reel link
                        </Text>
                        <Box flex={1} h="1px" bg="rgba(255, 255, 255, 0.1)" />
                    </Flex>

                    {/* Reel Link Input */}
                    <Box position="relative">
                        <Input
                            placeholder="https://instagram.com/reel/..."
                            value={reelLink}
                            onChange={(e) => setReelLink(e.target.value)}
                            bg="rgba(255, 255, 255, 0.05)"
                            border="1px solid"
                            borderColor="rgba(255, 255, 255, 0.1)"
                            borderRadius="xl"
                            color="white"
                            _placeholder={{ color: 'rgba(255, 255, 255, 0.4)' }}
                            _focus={{
                                borderColor: '#7c3aed',
                                boxShadow: '0 0 0 1px #7c3aed',
                            }}
                            pr="50px"
                        />
                        <Box
                            position="absolute"
                            right={2}
                            top="50%"
                            transform="translateY(-50%)"
                            as="button"
                            onClick={handleReelSubmit}
                            bg="#7c3aed"
                            color="white"
                            borderRadius="full"
                            w={8}
                            h={8}
                            display="flex"
                            alignItems="center"
                            justifyContent="center"
                            cursor="pointer"
                            _hover={{ bg: '#6d28d9' }}
                            transition="all 0.2s"
                        >
                            <FiArrowRight size={14} />
                        </Box>
                    </Box>
                </Flex>
            </GlassCard>
        </Box>
    );
}
