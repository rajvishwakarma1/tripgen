'use client';

import { Box, VStack } from '@chakra-ui/react';
import HeroSection from '@/components/home/HeroSection';
import QueryCarousel from '@/components/home/QueryCarousel';
import SocialCTAs from '@/components/home/SocialCTAs';

export default function Home() {
  return (
    <Box>
      <HeroSection />
      <VStack spacing={4} pb={8}>
        <QueryCarousel />
        <SocialCTAs />
      </VStack>
    </Box>
  );
}
