'use client';

import { useState, useMemo } from 'react';
import { Box, Flex, Text } from '@chakra-ui/react';
import SearchBar from '@/components/videos/SearchBar';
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
        alert(`Opening: ${video.title} - ${video.location}`);
    };

    return (
        <Box p={4}>
            <Flex direction="column" gap={6}>
                {/* Header */}
                <Flex direction="column" gap={1}>
                    <Text fontSize="xl" fontWeight="700" color="white">
                        Find inspiration for your next vacation
                    </Text>
                </Flex>

                {/* Search Bar */}
                <SearchBar
                    value={searchQuery}
                    onChange={setSearchQuery}
                    placeholder="Search destinations..."
                />

                {/* Section Title */}
                <Text fontSize="sm" color="rgba(255, 255, 255, 0.7)">
                    Trending videos shared by users like you
                </Text>

                {/* Video Grid */}
                <VideoGrid videos={filteredVideos} onVideoClick={handleVideoClick} />

                {/* No Results */}
                {filteredVideos.length === 0 && (
                    <Flex direction="column" align="center" py={10} gap={2}>
                        <Text color="rgba(255, 255, 255, 0.7)" fontSize="lg">
                            No videos found
                        </Text>
                        <Text color="rgba(255, 255, 255, 0.5)" fontSize="sm">
                            Try searching for a different destination
                        </Text>
                    </Flex>
                )}
            </Flex>
        </Box>
    );
}
