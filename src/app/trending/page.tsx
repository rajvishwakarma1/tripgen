'use client';

import { useState, useMemo } from 'react';
import { Box, Flex, Text, Input, Grid } from '@chakra-ui/react';
import { FiSearch } from 'react-icons/fi';
import VideoCard from '@/components/videos/VideoCard';
import PageTransition from '@/components/layout/PageTransition';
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
        <PageTransition>
            <Box p={4} pb={28}>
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
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Japan tra"
                            bg="rgba(255, 255, 255, 0.05)"
                            border="1px solid rgba(255, 255, 255, 0.1)"
                            borderRadius="xl"
                            color="white"
                            fontSize="sm"
                            py={5}
                            pl={11}
                            _placeholder={{ color: 'rgba(255, 255, 255, 0.4)' }}
                            _focus={{
                                borderColor: 'rgba(139, 92, 246, 0.5)',
                                boxShadow: '0 0 0 1px rgba(139, 92, 246, 0.2)',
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
            </Box>
        </PageTransition>
    );
}

