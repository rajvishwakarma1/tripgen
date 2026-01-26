'use client';

import { useState, useMemo, useEffect } from 'react';
import { Box, Flex, Text, Input, Grid } from '@chakra-ui/react';
import { FiSearch } from 'react-icons/fi';
import VideoCard from '@/components/videos/VideoCard';
import BottomNav from '@/components/layout/BottomNav';
import { TRENDING_VIDEOS } from '@/lib/constants';

export default function TrendingPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [placeholder, setPlaceholder] = useState('');
    const [isTyping, setIsTyping] = useState(true);
    const [currentQueryIndex, setCurrentQueryIndex] = useState(0);

    const sampleQueries = [
        'Japan travel',
        'Beach vacation Thailand',
        'Europe backpacking',
        'Safari in Kenya',
        'Iceland northern lights',
    ];

    const filteredVideos = useMemo(() => {
        if (!searchQuery.trim()) return TRENDING_VIDEOS;

        const query = searchQuery.toLowerCase();
        return TRENDING_VIDEOS.filter(
            (video) =>
                video.title.toLowerCase().includes(query) ||
                video.location.toLowerCase().includes(query)
        );
    }, [searchQuery]);

    const handleVideoClick = (video: typeof TRENDING_VIDEOS[0]) => {
        console.log('Opening video:', video.title);
    };

    // Cycling typing animation effect
    useEffect(() => {
        if (!isTyping) return;

        let currentIndex = 0;
        let typingInterval: NodeJS.Timeout;
        let queryChangeTimeout: NodeJS.Timeout;

        const typeQuery = () => {
            const currentQuery = sampleQueries[currentQueryIndex];

            typingInterval = setInterval(() => {
                if (currentIndex <= currentQuery.length) {
                    setPlaceholder(currentQuery.slice(0, currentIndex));
                    currentIndex++;
                } else {
                    clearInterval(typingInterval);
                    // Wait 4 seconds before moving to next query
                    queryChangeTimeout = setTimeout(() => {
                        setCurrentQueryIndex((prev) => (prev + 1) % sampleQueries.length);
                        currentIndex = 0;
                    }, 3000);
                }
            }, 100); // Typing speed
        };

        typeQuery();

        return () => {
            clearInterval(typingInterval);
            clearTimeout(queryChangeTimeout);
        };
    }, [currentQueryIndex, isTyping]);

    const handleInputFocus = () => {
        setIsTyping(false);
        setPlaceholder('Search for destinations...');
    };

    const handleInputBlur = () => {
        // If input is empty, restart typing animation after 3 seconds
        if (!searchQuery.trim()) {
            setTimeout(() => {
                setIsTyping(true);
                setCurrentQueryIndex(0);
            }, 3000);
        }
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setIsTyping(false);
        setSearchQuery(e.target.value);
    };

    return (
        <Box px={4} pt={8} pb={28}>
            <Flex direction="column" gap={5}>
                {/* Header */}
                <Text fontSize="lg" fontWeight="600" color="white">
                    Find inspiration for your next vacation
                </Text>

                {/* Search Bar */}
                <Box position="relative">
                    <Box
                        position="absolute"
                        left={4}
                        top="50%"
                        transform="translateY(-50%)"
                        color="rgba(255, 255, 255, 0.4)"
                        zIndex={1}
                        pointerEvents="none"
                    >
                        <FiSearch size={16} />
                    </Box>
                    <Input
                        value={searchQuery}
                        onChange={handleInputChange}
                        onFocus={handleInputFocus}
                        onBlur={handleInputBlur}
                        placeholder={placeholder}
                        bg="rgba(255, 255, 255, 0.05)"
                        border="1px solid rgba(255, 255, 255, 0.1)"
                        borderRadius="xl"
                        color="white"
                        fontSize="sm"
                        py={5}
                        pl={11}
                        _placeholder={{ color: 'rgba(255, 255, 255, 0.4)' }}
                        _focus={{
                            borderColor: 'rgba(255, 255, 255, 0.2)',
                            boxShadow: 'none',
                            outline: 'none',
                        }}
                    />
                </Box>

                {/* Section Label */}
                <Text fontSize="sm" color="rgba(255, 255, 255, 0.5)">
                    Trending videos shared by users like you
                </Text>

                {/* Video Grid */}
                <Grid templateColumns="repeat(2, 1fr)" gap={3}>
                    {filteredVideos.map((video) => (
                        <VideoCard
                            key={video.id}
                            thumbnail={video.thumbnail}
                            title={video.title}
                            location={video.location}
                            likes={video.likes}
                            onClick={() => handleVideoClick(video)}
                        />
                    ))}
                </Grid>

                {/* No Results */}
                {filteredVideos.length === 0 && (
                    <Flex direction="column" align="center" py={12} gap={2}>
                        <Text color="rgba(255, 255, 255, 0.5)" fontSize="md">
                            No results found
                        </Text>
                        <Text color="rgba(255, 255, 255, 0.3)" fontSize="sm">
                            Try a different search term
                        </Text>
                    </Flex>
                )}
            </Flex>
            <BottomNav />
        </Box>
    );
}

