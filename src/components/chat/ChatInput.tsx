'use client';

import { useState } from 'react';
import { Box, Flex, Input } from '@chakra-ui/react';
import { FiSend } from 'react-icons/fi';

interface ChatInputProps {
    onSend: (message: string) => void;
    placeholder?: string;
}

export default function ChatInput({ onSend, placeholder = 'Type here...' }: ChatInputProps) {
    const [message, setMessage] = useState('');

    const handleSend = () => {
        if (message.trim()) {
            onSend(message);
            setMessage('');
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <Box
            position="fixed"
            bottom={0}
            left={0}
            right={0}
            bg="rgba(10, 15, 31, 0.95)"
            backdropFilter="blur(16px)"
            borderTop="1px solid"
            borderColor="rgba(255, 255, 255, 0.1)"
            p={4}
        >
            <Flex maxW="600px" mx="auto" position="relative">
                <Input
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder={placeholder}
                    bg="rgba(255, 255, 255, 0.05)"
                    border="1px solid"
                    borderColor="rgba(255, 255, 255, 0.1)"
                    borderRadius="full"
                    color="white"
                    _placeholder={{ color: 'rgba(255, 255, 255, 0.4)' }}
                    _focus={{
                        borderColor: '#7c3aed',
                        boxShadow: '0 0 0 1px #7c3aed',
                    }}
                    pr="50px"
                />
                <Box
                    position="absolute"
                    right={2}
                    top="50%"
                    transform="translateY(-50%)"
                    as="button"
                    onClick={handleSend}
                    bg="#7c3aed"
                    color="white"
                    borderRadius="full"
                    w={8}
                    h={8}
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                    cursor="pointer"
                    _hover={{ bg: '#6d28d9' }}
                    transition="all 0.2s"
                >
                    <FiSend size={14} />
                </Box>
            </Flex>
        </Box>
    );
}
