'use client';

import { Box, Flex } from '@chakra-ui/react';
import HeroSection from '@/components/home/HeroSection';
import QueryCarousel from '@/components/home/QueryCarousel';
import SocialCTAs from '@/components/home/SocialCTAs';

export default function Home() {
  return (
    <Box pb={24}>
      <HeroSection />
      <Flex direction="column" gap={4}>
        <QueryCarousel />
        <SocialCTAs />
      </Flex>
    </Box>
  );
}
