'use client';

import { useState } from 'react';
import { Box, Flex, Text, Container, Link } from '@chakra-ui/react';
import { FiAlertTriangle } from 'react-icons/fi';
import { APP_NAME } from '@/lib/constants';
import HeroSection from '@/components/home/HeroSection';
import QueryCarousel from '@/components/home/QueryCarousel';
import SocialCTAs from '@/components/home/SocialCTAs';
import PageTransition from '@/components/layout/PageTransition';

export default function Home() {
  const [showMobileNotice, setShowMobileNotice] = useState(false);
  const [carouselIndex, setCarouselIndex] = useState(0);

  return (
    <PageTransition>
      <Box>
        {/* Mobile UI - shown on smaller screens */}
        <Box display={{ base: 'block', lg: 'none' }} minH="100vh" bg="#000" pb={24}>
          <HeroSection activeIndex={carouselIndex} />
          <QueryCarousel
            activeIndex={carouselIndex}
            onIndexChange={setCarouselIndex}
          />
          <SocialCTAs />
        </Box>

        {/* Desktop Landing Page - shown on larger screens */}
        <Box display={{ base: 'none', lg: 'block' }}>
          {/* Hero Section - Full Screen */}
          <Box
            minH="100vh"
            position="relative"
            display="flex"
            flexDirection="column"
          >
            {/* Background */}
            <Box
              position="absolute"
              top={0}
              left={0}
              right={0}
              bottom={0}
              backgroundImage="url('https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=1920&q=80')"
              backgroundSize="cover"
              backgroundPosition="center"
              _after={{
                content: '""',
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                bg: 'linear-gradient(to bottom, rgba(0, 20, 60, 0.3) 0%, rgba(0, 10, 40, 0.5) 100%)',
              }}
            />

            {/* Header */}
            <Container maxW="1200px" px={{ base: 6, md: 8 }} position="relative" zIndex={10}>
              <Flex py={5} align="center">
                <Text
                  fontSize="lg"
                  fontWeight="700"
                  color="white"
                  display="flex"
                  alignItems="center"
                  gap={2}
                >
                  <Box
                    w={6}
                    h={6}
                    bg="white"
                    borderRadius="md"
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                    fontSize="sm"
                  >
                    ✈️
                  </Box>
                  {APP_NAME}
                </Text>
              </Flex>
            </Container>

            {/* Hero Content */}
            <Flex
              flex={1}
              direction="column"
              align="center"
              justify="center"
              textAlign="center"
              position="relative"
              zIndex={10}
            >
              <Container maxW="900px" px={{ base: 6, md: 8 }}>
                <Flex direction="column" align="center" gap={6}>
                  {/* Main Headline */}
                  <Text
                    fontSize={{ base: '3xl', md: '5xl', lg: '6xl' }}
                    fontWeight="400"
                    fontStyle="italic"
                    lineHeight="1.1"
                    css={{
                      background: 'linear-gradient(135deg, #c4b5fd 0%, #a78bfa 50%, #8b5cf6 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                    }}
                  >
                    Idea to vacation in minutes, not hours
                  </Text>

                  {/* Subheadline */}
                  <Flex direction="column" gap={2} align="center">
                    <Text
                      fontSize={{ base: 'md', md: 'lg' }}
                      color="white"
                      fontWeight="500"
                    >
                      ✨ From that inspiring Instagram reel to your actual boarding pass
                    </Text>
                    <Text
                      fontSize={{ base: 'sm', md: 'md' }}
                      color="rgba(255, 255, 255, 0.7)"
                    >
                      Turn Instagram reels, conversations, or any travel inspiration into real,
                      <br />
                      bookable adventures—instantly.
                    </Text>
                  </Flex>

                  {/* CTA Buttons */}
                  <Flex gap={3} mt={6} flexWrap="wrap" justify="center" align="center">
                    {/* Watch Video Button */}
                    <Link
                      href="https://www.youtube.com/watch?v=dQw4w9WgXcQ"
                      target="_blank"
                      rel="noopener noreferrer"
                      bg="white"
                      color="gray.900"
                      px={6}
                      py={3}
                      h="48px"
                      borderRadius="full"
                      display="inline-flex"
                      alignItems="center"
                      justifyContent="center"
                      gap={2}
                      fontWeight="600"
                      fontSize="sm"
                      _hover={{
                        transform: 'scale(1.02)',
                        boxShadow: '0 8px 30px rgba(255, 255, 255, 0.2)',
                        textDecoration: 'none',
                      }}
                      transition="all 0.2s"
                      textDecoration="none"
                    >
                      <Text color="red.500" fontSize="md">▶</Text>
                      Watch Demo Video
                    </Link>

                    {/* Continue to Website */}
                    <Box
                      as="button"
                      onClick={() => setShowMobileNotice(true)}
                      bg="transparent"
                      color="white"
                      px={6}
                      py={3}
                      h="48px"
                      borderRadius="full"
                      border="1px solid rgba(255, 255, 255, 0.4)"
                      fontWeight="500"
                      fontSize="sm"
                      display="inline-flex"
                      alignItems="center"
                      justifyContent="center"
                      _hover={{
                        bg: 'rgba(255, 255, 255, 0.1)',
                        borderColor: 'rgba(255, 255, 255, 0.6)',
                      }}
                      transition="all 0.2s"
                    >
                      Continue to website
                    </Box>
                  </Flex>

                  {/* Mobile Only Notice */}
                  {showMobileNotice && (
                    <Box
                      bg="rgba(255, 255, 255, 0.1)"
                      backdropFilter="blur(20px)"
                      border="1px solid rgba(255, 255, 255, 0.2)"
                      borderRadius="2xl"
                      px={6}
                      py={4}
                      mt={4}
                      maxW="500px"
                    >
                      <Flex align="center" gap={3}>
                        <Box color="orange.400">
                          <FiAlertTriangle size={24} />
                        </Box>
                        <Text color="white" fontSize="sm">
                          We are only available on mobile. Please download our app or visit from a mobile device.
                        </Text>
                      </Flex>
                    </Box>
                  )}
                </Flex>
              </Container>
            </Flex>
          </Box>

          {/* How It Works Section */}
          <Box bg="white" py={20}>
            <Container maxW="1200px" px={{ base: 6, md: 8 }}>
              <Flex direction="column" align="center">
                <Text
                  textAlign="center"
                  fontSize={{ base: 'md', md: 'lg' }}
                  color="gray.600"
                  mb={16}
                  maxW="600px"
                >
                  Stop dreaming, start traveling. Our AI makes trip planning as easy as saving a video.
                </Text>

                {/* 3 Steps */}
                <Flex
                  justify="center"
                  gap={{ base: 6, md: 10 }}
                  flexWrap="wrap"
                  w="full"
                >
                  {/* Save */}
                  <Flex direction="column" align="center" w={{ base: 'full', sm: '280px' }} maxW="280px">
                    <Box position="relative" mb={4}>
                      {/* Number Badge */}
                      <Flex
                        position="absolute"
                        top={-3}
                        left={-3}
                        w={10}
                        h={10}
                        bg="red.50"
                        borderRadius="full"
                        align="center"
                        justify="center"
                        zIndex={2}
                        border="2px solid white"
                        boxShadow="0 4px 12px rgba(0,0,0,0.1)"
                      >
                        <Text color="red.400" fontSize="lg">♥</Text>
                      </Flex>
                      <Box
                        position="absolute"
                        top={-3}
                        right={-3}
                        w={8}
                        h={8}
                        bg="purple.100"
                        borderRadius="full"
                        display="flex"
                        alignItems="center"
                        justifyContent="center"
                        fontSize="sm"
                        fontWeight="700"
                        color="purple.600"
                        zIndex={2}
                        border="2px solid white"
                      >
                        1
                      </Box>
                      {/* Phone Mockup */}
                      <Box
                        w="220px"
                        h="420px"
                        bg="gray.900"
                        borderRadius="3xl"
                        overflow="hidden"
                        boxShadow="0 25px 60px rgba(0, 0, 0, 0.4)"
                        border="6px solid #1a1a1a"
                      >
                        <Box
                          w="full"
                          h="full"
                          bg="linear-gradient(180deg, #1a1a2e 0%, #16213e 100%)"
                          p={5}
                          position="relative"
                        >
                          {/* Status bar */}
                          <Flex justify="space-between" color="white" fontSize="xs" mb={6}>
                            <Text>9:41</Text>
                            <Flex gap={1}>
                              <Text>📶</Text>
                              <Text>🔋</Text>
                            </Flex>
                          </Flex>
                          <Text color="white" fontSize="3xl" fontWeight="700" fontStyle="italic">
                            Save
                          </Text>
                          <Text color="gray.400" fontSize="xs" mt={3} lineHeight="1.5">
                            Save your favorite travel videos on <Text as="span" color="red.400">Youtube</Text> & <Text as="span" color="pink.400">Insta</Text> and use them to create custom itineraries
                          </Text>
                          {/* YouTube/Instagram icons */}
                          <Flex mt={6} gap={3}>
                            <Box w={10} h={10} bg="red.600" borderRadius="lg" display="flex" alignItems="center" justifyContent="center">
                              <Text color="white" fontSize="lg">▶</Text>
                            </Box>
                            <Box
                              w={10}
                              h={10}
                              borderRadius="lg"
                              display="flex"
                              alignItems="center"
                              justifyContent="center"
                              bg="linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)"
                            >
                              <Text color="white" fontSize="lg">📷</Text>
                            </Box>
                          </Flex>
                          {/* Sample content */}
                          <Box
                            mt={6}
                            bg="rgba(255,255,255,0.05)"
                            borderRadius="xl"
                            p={3}
                            border="1px solid rgba(255,255,255,0.1)"
                          >
                            <Text color="gray.300" fontSize="xs">17 Most Beautiful Countries in...</Text>
                          </Box>
                        </Box>
                      </Box>
                    </Box>
                  </Flex>

                  {/* Plan */}
                  <Flex direction="column" align="center" w={{ base: 'full', sm: '280px' }} maxW="280px">
                    <Box position="relative" mb={4}>
                      {/* Calendar Badge */}
                      <Flex
                        position="absolute"
                        top={-3}
                        left={-3}
                        w={10}
                        h={10}
                        bg="purple.50"
                        borderRadius="full"
                        align="center"
                        justify="center"
                        zIndex={2}
                        border="2px solid white"
                        boxShadow="0 4px 12px rgba(0,0,0,0.1)"
                      >
                        <Text color="purple.500" fontSize="lg">📅</Text>
                      </Flex>
                      <Box
                        position="absolute"
                        top={-3}
                        right={-3}
                        w={8}
                        h={8}
                        bg="purple.100"
                        borderRadius="full"
                        display="flex"
                        alignItems="center"
                        justifyContent="center"
                        fontSize="sm"
                        fontWeight="700"
                        color="purple.600"
                        zIndex={2}
                        border="2px solid white"
                      >
                        2
                      </Box>
                      {/* Phone Mockup with Bali image */}
                      <Box
                        w="220px"
                        h="420px"
                        bg="gray.900"
                        borderRadius="3xl"
                        overflow="hidden"
                        boxShadow="0 25px 60px rgba(0, 0, 0, 0.4)"
                        border="6px solid #1a1a1a"
                      >
                        <Box
                          w="full"
                          h="full"
                          backgroundImage="url('https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=500&q=80')"
                          backgroundSize="cover"
                          backgroundPosition="center"
                          position="relative"
                        >
                          <Box
                            position="absolute"
                            top={0}
                            left={0}
                            right={0}
                            bottom={0}
                            bg="linear-gradient(to bottom, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.7) 100%)"
                          />
                          <Box position="relative" p={5}>
                            {/* Status bar */}
                            <Flex justify="space-between" color="white" fontSize="xs" mb={6}>
                              <Text>9:41</Text>
                              <Flex gap={1}>
                                <Text>📶</Text>
                                <Text>🔋</Text>
                              </Flex>
                            </Flex>
                            <Text color="white" fontSize="3xl" fontWeight="700" fontStyle="italic">
                              Plan
                            </Text>
                            <Text color="gray.200" fontSize="xs" mt={3} lineHeight="1.5">
                              Plan your travel with Trippy AI and our <Text as="span" color="purple.300">AI trip advisor</Text> will tailor the perfect plan for your travel adventures
                            </Text>
                          </Box>
                          {/* Bottom text */}
                          <Box position="absolute" bottom={5} left={5} right={5}>
                            <Text color="white" fontSize="xs" fontWeight="500">
                              Custom 10 Day Itinerary for Bali
                            </Text>
                          </Box>
                        </Box>
                      </Box>
                    </Box>
                  </Flex>

                  {/* Book */}
                  <Flex direction="column" align="center" w={{ base: 'full', sm: '280px' }} maxW="280px">
                    <Box position="relative" mb={4}>
                      {/* Credit Card Badge */}
                      <Flex
                        position="absolute"
                        top={-3}
                        left={-3}
                        w={10}
                        h={10}
                        bg="green.50"
                        borderRadius="full"
                        align="center"
                        justify="center"
                        zIndex={2}
                        border="2px solid white"
                        boxShadow="0 4px 12px rgba(0,0,0,0.1)"
                      >
                        <Text color="green.500" fontSize="lg">💳</Text>
                      </Flex>
                      <Box
                        position="absolute"
                        top={-3}
                        right={-3}
                        w={8}
                        h={8}
                        bg="purple.100"
                        borderRadius="full"
                        display="flex"
                        alignItems="center"
                        justifyContent="center"
                        fontSize="sm"
                        fontWeight="700"
                        color="purple.600"
                        zIndex={2}
                        border="2px solid white"
                      >
                        3
                      </Box>
                      {/* Phone Mockup with Northern Lights */}
                      <Box
                        w="220px"
                        h="420px"
                        bg="gray.900"
                        borderRadius="3xl"
                        overflow="hidden"
                        boxShadow="0 25px 60px rgba(0, 0, 0, 0.4)"
                        border="6px solid #1a1a1a"
                      >
                        <Box
                          w="full"
                          h="full"
                          backgroundImage="url('https://images.unsplash.com/photo-1507272931001-fc06c17e4f43?w=500&q=80')"
                          backgroundSize="cover"
                          backgroundPosition="center"
                          position="relative"
                        >
                          <Box
                            position="absolute"
                            top={0}
                            left={0}
                            right={0}
                            bottom={0}
                            bg="linear-gradient(to bottom, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.7) 100%)"
                          />
                          <Box position="relative" p={5}>
                            {/* Status bar */}
                            <Flex justify="space-between" color="white" fontSize="xs" mb={6}>
                              <Text>9:41</Text>
                              <Flex gap={1}>
                                <Text>📶</Text>
                                <Text>🔋</Text>
                              </Flex>
                            </Flex>
                            <Text color="white" fontSize="3xl" fontWeight="700" fontStyle="italic">
                              Book
                            </Text>
                            <Text color="gray.200" fontSize="xs" mt={3} lineHeight="1.5">
                              Book your tickets and hotel seamlessly with in-app <Text as="span" color="green.300">travel partner integrations</Text>
                            </Text>
                          </Box>
                          {/* Bottom text */}
                          <Box position="absolute" bottom={5} left={5} right={5}>
                            <Text color="white" fontSize="xs" fontWeight="500">
                              10 day Northern Light Itinerary
                            </Text>
                          </Box>
                        </Box>
                      </Box>
                    </Box>
                  </Flex>
                </Flex>
              </Flex>
            </Container>
          </Box>

          {/* CTA Section */}
          <Box
            position="relative"
            py={24}
            overflow="hidden"
          >
            {/* Background Image */}
            <Box
              position="absolute"
              top={0}
              left={0}
              right={0}
              bottom={0}
              backgroundImage="url('https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1920&q=80')"
              backgroundSize="cover"
              backgroundPosition="center"
              _after={{
                content: '""',
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                bg: 'linear-gradient(to bottom, rgba(0, 0, 0, 0.5) 0%, rgba(0, 0, 0, 0.7) 100%)',
              }}
            />

            <Container maxW="900px" px={{ base: 6, md: 8 }} position="relative" zIndex={1}>
              <Flex direction="column" align="center" textAlign="center" gap={6}>
                {/* Badge */}
                <Flex
                  bg="rgba(255, 255, 255, 0.1)"
                  backdropFilter="blur(10px)"
                  border="1px solid rgba(255, 255, 255, 0.2)"
                  borderRadius="full"
                  px={4}
                  py={2}
                  align="center"
                  gap={2}
                >
                  <Text color="white" fontSize="sm">📍 Your next adventure awaits</Text>
                </Flex>

                {/* Headline */}
                <Text
                  fontSize={{ base: '3xl', md: '5xl', lg: '6xl' }}
                  fontWeight="700"
                  color="white"
                  lineHeight="1.1"
                >
                  Stop scrolling.{' '}
                  <Text
                    as="span"
                    css={{
                      background: 'linear-gradient(135deg, #c4b5fd 0%, #a78bfa 50%, #8b5cf6 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                    }}
                  >
                    Start traveling.
                  </Text>
                </Text>

                {/* Subheadline */}
                <Text
                  fontSize={{ base: 'sm', md: 'md' }}
                  color="rgba(255, 255, 255, 0.8)"
                  maxW="600px"
                >
                  Join thousands of travelers who&apos;ve turned their Instagram saves into real vacations.
                  <br />
                  Download {APP_NAME} and let AI handle the planning while you pack your bags.
                </Text>

                {/* CTA Buttons */}
                <Flex gap={3} mt={6} flexWrap="wrap" justify="center" align="center">
                  {/* Watch Video Button */}
                  <Link
                    href="https://www.youtube.com/watch?v=dQw4w9WgXcQ"
                    target="_blank"
                    rel="noopener noreferrer"
                    bg="white"
                    color="gray.900"
                    px={6}
                    py={3}
                    h="48px"
                    borderRadius="full"
                    display="inline-flex"
                    alignItems="center"
                    justifyContent="center"
                    gap={2}
                    fontWeight="600"
                    fontSize="sm"
                    _hover={{
                      transform: 'scale(1.02)',
                      boxShadow: '0 8px 30px rgba(255, 255, 255, 0.2)',
                      textDecoration: 'none',
                    }}
                    transition="all 0.2s"
                    textDecoration="none"
                  >
                    <Text color="red.500" fontSize="md">▶</Text>
                    Watch Demo Video
                  </Link>

                  {/* Continue to Website */}
                  <Box
                    as="button"
                    onClick={() => setShowMobileNotice(true)}
                    bg="purple.500"
                    color="white"
                    px={6}
                    py={3}
                    h="48px"
                    borderRadius="full"
                    fontWeight="600"
                    fontSize="sm"
                    display="inline-flex"
                    alignItems="center"
                    justifyContent="center"
                    _hover={{
                      bg: 'purple.600',
                      transform: 'scale(1.02)',
                    }}
                    transition="all 0.2s"
                  >
                    Continue to website
                  </Box>
                </Flex>
              </Flex>
            </Container>
          </Box>

          {/* Footer */}
          <Box bg="#0a0a0a" pt={20} pb={0} position="relative" overflow="hidden">
            <Container maxW="1200px" px={{ base: 6, md: 8 }}>
              {/* Main Footer Content */}
              <Flex
                direction={{ base: 'column', lg: 'row' }}
                justify="space-between"
                gap={{ base: 12, lg: 20 }}
                mb={16}
              >
                {/* Left Side - Brand & App Buttons */}
                <Box maxW={{ base: 'full', lg: '320px' }}>
                  {/* Brand Logo */}
                  <Flex align="center" gap={2} mb={5}>
                    <Box
                      w={8}
                      h={8}
                      bg="purple.500"
                      borderRadius="lg"
                      display="flex"
                      alignItems="center"
                      justifyContent="center"
                    >
                      <Text fontSize="md" color="white">✈️</Text>
                    </Box>
                    <Text color="white" fontSize="xl" fontWeight="700">
                      {APP_NAME}
                    </Text>
                  </Flex>

                  <Text color="gray.400" fontSize="sm" lineHeight="1.7" mb={6}>
                    Turn your travel dreams into reality. From Instagram inspiration to your boarding pass — we handle the planning.
                  </Text>

                  {/* App Store Buttons */}
                  <Flex gap={3}>
                    <Link
                      href="#"
                      bg="#1a1a1a"
                      border="1px solid"
                      borderColor="gray.700"
                      color="white"
                      px={4}
                      py={2.5}
                      borderRadius="xl"
                      display="flex"
                      alignItems="center"
                      gap={2}
                      _hover={{ borderColor: 'gray.500', textDecoration: 'none' }}
                      textDecoration="none"
                      transition="all 0.2s"
                    >
                      <Text fontSize="xl">🍎</Text>
                      <Box>
                        <Text fontSize="9px" color="gray.500" lineHeight="1">Download on the</Text>
                        <Text fontSize="sm" fontWeight="600" lineHeight="1.2">App Store</Text>
                      </Box>
                    </Link>
                    <Link
                      href="#"
                      bg="#1a1a1a"
                      border="1px solid"
                      borderColor="gray.700"
                      color="white"
                      px={4}
                      py={2.5}
                      borderRadius="xl"
                      display="flex"
                      alignItems="center"
                      gap={2}
                      _hover={{ borderColor: 'gray.500', textDecoration: 'none' }}
                      textDecoration="none"
                      transition="all 0.2s"
                    >
                      <Text fontSize="xl">▶️</Text>
                      <Box>
                        <Text fontSize="9px" color="gray.500" lineHeight="1">GET IT ON</Text>
                        <Text fontSize="sm" fontWeight="600" lineHeight="1.2">Google Play</Text>
                      </Box>
                    </Link>
                  </Flex>
                </Box>

                {/* Right Side - Navigation Links */}
                <Flex gap={{ base: 10, md: 20 }} flexWrap="wrap">
                  {/* Company */}
                  <Box>
                    <Text color="gray.500" fontSize="xs" fontWeight="600" mb={4} textTransform="uppercase" letterSpacing="0.1em">
                      Company
                    </Text>
                    <Flex direction="column" gap={3}>
                      <Link href="#" color="gray.300" fontSize="sm" _hover={{ color: 'white' }} textDecoration="none">Why Trippy?</Link>
                      <Link href="#" color="gray.300" fontSize="sm" _hover={{ color: 'white' }} textDecoration="none">About Us</Link>
                      <Link href="#" color="gray.300" fontSize="sm" _hover={{ color: 'white' }} textDecoration="none">Careers</Link>
                      <Link href="#" color="gray.300" fontSize="sm" _hover={{ color: 'white' }} textDecoration="none">Contact</Link>
                    </Flex>
                  </Box>

                  {/* Product */}
                  <Box>
                    <Text color="gray.500" fontSize="xs" fontWeight="600" mb={4} textTransform="uppercase" letterSpacing="0.1em">
                      Product
                    </Text>
                    <Flex direction="column" gap={3}>
                      <Link href="#" color="gray.300" fontSize="sm" _hover={{ color: 'white' }} textDecoration="none">AI Planner</Link>
                      <Link href="#" color="gray.300" fontSize="sm" _hover={{ color: 'white' }} textDecoration="none">Features</Link>
                      <Link href="#" color="gray.300" fontSize="sm" _hover={{ color: 'white' }} textDecoration="none">Pricing</Link>
                    </Flex>
                  </Box>

                  {/* Legal */}
                  <Box>
                    <Text color="gray.500" fontSize="xs" fontWeight="600" mb={4} textTransform="uppercase" letterSpacing="0.1em">
                      Legal
                    </Text>
                    <Flex direction="column" gap={3}>
                      <Link href="#" color="gray.300" fontSize="sm" _hover={{ color: 'white' }} textDecoration="none">Privacy Policy</Link>
                      <Link href="#" color="gray.300" fontSize="sm" _hover={{ color: 'white' }} textDecoration="none">Terms of Use</Link>
                    </Flex>
                  </Box>
                </Flex>
              </Flex>

              {/* Bottom Bar */}
              <Box borderTop="1px solid" borderColor="gray.800" pt={6} pb={8}>
                <Text color="gray.600" fontSize="xs">
                  © 2025 {APP_NAME}. All rights reserved.
                </Text>
              </Box>
            </Container>

            {/* Large Brand Text - Cut off at bottom */}
            <Box
              position="relative"
              w="full"
              h={{ base: '100px', md: '160px', lg: '200px' }}
              overflow="hidden"
              mt={-4}
            >
              <Text
                fontSize={{ base: '140px', md: '220px', lg: '300px' }}
                fontWeight="900"
                color="rgba(255, 255, 255, 0.04)"
                textAlign="center"
                lineHeight="0.75"
                letterSpacing="-0.03em"
                userSelect="none"
                position="absolute"
                left="50%"
                top="0"
                transform="translateX(-50%)"
                whiteSpace="nowrap"
                fontFamily="system-ui, -apple-system, sans-serif"
              >
                trippyai
              </Text>
            </Box>
          </Box>
        </Box>
      </Box>
    </PageTransition>
  );
}

