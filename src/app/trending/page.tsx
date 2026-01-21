'use client';

import { useState, useMemo } from 'react';
import { Box, Flex, Text, Input } from '@chakra-ui/react';
import { FiSearch } from 'react-icons/fi';
import VideoGrid from '@/components/videos/VideoGrid';
import { TRENDING_VIDEOS } from '@/lib/constants';

export default function TrendingPage() {
    const [searchQuery, setSearchQuery] = useState('');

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

    return (
        <Box p={5}>
            <Flex direction="column" gap={6}>
                {/* Header */}
                <Flex direction="column" gap={1}>
                    <Text fontSize="xl" fontWeight="600" color="rgba(255, 255, 255, 0.95)" letterSpacing="-0.02em">
                        Explore
                    </Text>
                    <Text fontSize="sm" color="rgba(255, 255, 255, 0.45)">
                        Find inspiration for your next adventure
                    </Text>
                </Flex>

                {/* Search Bar */}
                <Box position="relative">
                    <Box
                        position="absolute"
                        left={4}
                        top="50%"
                        transform="translateY(-50%)"
                        color="rgba(255, 255, 255, 0.35)"
                        zIndex={1}
                        pointerEvents="none"
                    >
                        <FiSearch size={16} />
                    </Box>
                    <Input
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search destinations..."
                        bg="rgba(255, 255, 255, 0.03)"
                        border="1px solid rgba(255, 255, 255, 0.06)"
                        borderRadius="xl"
                        color="white"
                        fontSize="sm"
                        py={5}
                        pl={11}
                        _placeholder={{ color: 'rgba(255, 255, 255, 0.3)' }}
                        _focus={{
                            borderColor: 'rgba(139, 92, 246, 0.5)',
                            boxShadow: '0 0 0 1px rgba(139, 92, 246, 0.2)',
                        }}
                    />
                </Box>

                {/* Section Label */}
                <Text fontSize="xs" color="rgba(255, 255, 255, 0.35)" textTransform="uppercase" letterSpacing="0.1em" fontWeight="500">
                    Trending now
                </Text>

                {/* Video Grid */}
                <VideoGrid videos={filteredVideos} onVideoClick={handleVideoClick} />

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
        </Box>
    );
}
