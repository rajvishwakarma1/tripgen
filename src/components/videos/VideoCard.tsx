'use client';

import { Box, Flex, Text, Image } from '@chakra-ui/react';
import { FiPlay } from 'react-icons/fi';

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
            cursor="pointer"
            onClick={onClick}
            transition="all 0.2s ease"
            _hover={{
                transform: 'scale(1.02)',
            }}
        >
            {/* Thumbnail */}
            <Box
                position="relative"
                borderRadius="xl"
                overflow="hidden"
                style={{ aspectRatio: '9 / 12' }}
            >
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
                    top="50%"
                    left="50%"
                    transform="translate(-50%, -50%)"
                    w={12}
                    h={12}
                    bg="rgba(0, 0, 0, 0.5)"
                    backdropFilter="blur(4px)"
                    borderRadius="full"
                    align="center"
                    justify="center"
                    border="2px solid rgba(255, 255, 255, 0.3)"
                >
                    <FiPlay size={20} color="white" style={{ marginLeft: 2 }} />
                </Flex>

                {/* Gradient Overlay */}
                <Box
                    position="absolute"
                    bottom={0}
                    left={0}
                    right={0}
                    h="40%"
                    bg="linear-gradient(to top, rgba(0, 0, 0, 0.8) 0%, transparent 100%)"
                    pointerEvents="none"
                />
            </Box>

            {/* Title */}
            <Text
                mt={2}
                fontSize="sm"
                fontWeight="500"
                color="white"
                lineHeight="1.4"
                css={{
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                }}
            >
                {title}
            </Text>
        </Box>
    );
}
