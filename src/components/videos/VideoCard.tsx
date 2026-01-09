'use client';

import { Box, Flex, Text, Image } from '@chakra-ui/react';
import { FiPlay, FiHeart } from 'react-icons/fi';

interface VideoCardProps {
    thumbnail: string;
    title: string;
    location: string;
    likes: number;
    onClick?: () => void;
}

export default function VideoCard({ thumbnail, title, location, likes, onClick }: VideoCardProps) {
    return (
        <Box
            position="relative"
            borderRadius="xl"
            overflow="hidden"
            cursor="pointer"
            onClick={onClick}
            transition="all 0.2s"
            _hover={{ transform: 'scale(1.02)' }}
        >
            {/* Thumbnail */}
            <Box position="relative" style={{ aspectRatio: '9 / 16' }}>
                <Image
                    src={thumbnail}
                    alt={title}
                    objectFit="cover"
                    w="full"
                    h="full"
                />

                {/* Play Button Overlay */}
                <Flex
                    position="absolute"
                    top={0}
                    left={0}
                    right={0}
                    bottom={0}
                    align="center"
                    justify="center"
                >
                    <Flex
                        w={12}
                        h={12}
                        bg="rgba(255, 255, 255, 0.9)"
                        borderRadius="full"
                        align="center"
                        justify="center"
                    >
                        <FiPlay size={20} color="black" style={{ marginLeft: 2 }} />
                    </Flex>
                </Flex>

                {/* Gradient Overlay */}
                <Box
                    position="absolute"
                    bottom={0}
                    left={0}
                    right={0}
                    h="50%"
                    bg="linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 100%)"
                />
            </Box>

            {/* Info */}
            <Flex
                direction="column"
                position="absolute"
                bottom={0}
                left={0}
                right={0}
                p={3}
                gap={1}
            >
                <Text
                    fontSize="sm"
                    fontWeight="600"
                    color="white"
                    noOfLines={2}
                >
                    {title}
                </Text>
                <Flex align="center" gap={1}>
                    <FiHeart size={12} color="#ec4899" />
                    <Text fontSize="xs" color="rgba(255, 255, 255, 0.7)">
                        {likes.toLocaleString()}
                    </Text>
                </Flex>
            </Flex>
        </Box>
    );
}
