'use client';

import { Box, Flex, Text } from '@chakra-ui/react';

interface MessageBubbleProps {
    message: string;
    isUser?: boolean;
    timestamp?: string;
}

export default function MessageBubble({ message, isUser = false, timestamp }: MessageBubbleProps) {
    return (
        <Flex justify={isUser ? 'flex-end' : 'flex-start'} w="full">
            <Box
                maxW="80%"
                bg={isUser ? '#7c3aed' : 'rgba(255, 255, 255, 0.05)'}
                borderRadius="2xl"
                borderBottomRightRadius={isUser ? 'sm' : '2xl'}
                borderBottomLeftRadius={isUser ? '2xl' : 'sm'}
                px={4}
                py={3}
                border={isUser ? 'none' : '1px solid'}
                borderColor="rgba(255, 255, 255, 0.1)"
            >
                <Text color="white" fontSize="md">
                    {message}
                </Text>
                {timestamp && (
                    <Text
                        color="rgba(255, 255, 255, 0.5)"
                        fontSize="xs"
                        mt={1}
                        textAlign={isUser ? 'right' : 'left'}
                    >
                        {timestamp}
                    </Text>
                )}
            </Box>
        </Flex>
    );
}
