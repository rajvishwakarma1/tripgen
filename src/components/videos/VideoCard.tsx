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
            transition="all 0.25s ease"
            _hover={{
                transform: 'scale(1.02)',
                '& .play-button': {
                    opacity: 1,
                    transform: 'translate(-50%, -50%) scale(1)',
                }
            }}
        >
            {/* Thumbnail */}
            <Box position="relative" style={{ aspectRatio: '9 / 14' }}>
                <Image
                    src={thumbnail}
                    alt={title}
                    objectFit="cover"
                    w="full"
                    h="full"
                />

                {/* Play Button */}
                <Flex
                    className="play-button"
                    position="absolute"
                    top="50%"
                    left="50%"
                    transform="translate(-50%, -50%) scale(0.9)"
                    w={12}
                    h={12}
                    bg="rgba(255, 255, 255, 0.95)"
                    borderRadius="full"
                    align="center"
                    justify="center"
                    opacity={0}
                    transition="all 0.25s ease"
                    boxShadow="0 4px 20px rgba(0, 0, 0, 0.3)"
                >
                    <FiPlay size={18} color="#0c0c1d" style={{ marginLeft: 2 }} />
                </Flex>

                {/* Gradient Overlay */}
                <Box
                    position="absolute"
                    bottom={0}
                    left={0}
                    right={0}
                    h="60%"
                    bg="linear-gradient(to top, rgba(12, 12, 29, 0.95) 0%, rgba(12, 12, 29, 0.5) 50%, transparent 100%)"
                    pointerEvents="none"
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
                    fontWeight="500"
                    color="rgba(255, 255, 255, 0.95)"
                    lineHeight="1.3"
                    css={{
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                    }}
                >
                    {title}
                </Text>
                <Flex align="center" gap={1}>
                    <FiHeart size={11} color="rgba(255, 255, 255, 0.4)" />
                    <Text fontSize="xs" color="rgba(255, 255, 255, 0.4)">
                        {likes.toLocaleString()}
                    </Text>
                </Flex>
            </Flex>
        </Box>
    );
}
