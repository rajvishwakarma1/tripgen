'use client';

import { Box, Flex, Text, Input, Button } from '@chakra-ui/react';
import { FaGoogle, FaApple } from 'react-icons/fa';

interface SignInModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function SignInModal({ isOpen, onClose }: SignInModalProps) {
    if (!isOpen) return null;

    return (
        <Box
            position="fixed"
            top={0}
            left={0}
            right={0}
            bottom={0}
            bg="rgba(0, 0, 0, 0.7)"
            backdropFilter="blur(8px)"
            display="flex"
            alignItems="center"
            justifyContent="center"
            zIndex={1000}
            onClick={onClose}
        >
            <Box
                bg="rgba(20, 25, 50, 0.95)"
                border="1px solid"
                borderColor="rgba(255, 255, 255, 0.1)"
                borderRadius="2xl"
                mx={4}
                maxW="400px"
                w="full"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <Flex justify="space-between" align="center" p={6} pb={0}>
                    <Text fontSize="xl" fontWeight="600" color="white">
                        Sign in to continue
                    </Text>
                    <Box
                        as="button"
                        onClick={onClose}
                        color="white"
                        fontSize="xl"
                        _hover={{ color: 'rgba(255, 255, 255, 0.7)' }}
                    >
                        ×
                    </Box>
                </Flex>

                {/* Body */}
                <Flex direction="column" gap={4} p={6}>
                    <Box
                        as="button"
                        w="full"
                        bg="rgba(255, 255, 255, 0.05)"
                        border="1px solid"
                        borderColor="rgba(255, 255, 255, 0.1)"
                        borderRadius="xl"
                        py={4}
                        display="flex"
                        alignItems="center"
                        justifyContent="center"
                        gap={3}
                        color="white"
                        _hover={{ bg: 'rgba(255, 255, 255, 0.1)' }}
                        transition="all 0.2s"
                    >
                        <FaGoogle />
                        Continue with Google
                    </Box>

                    <Box
                        as="button"
                        w="full"
                        bg="rgba(255, 255, 255, 0.05)"
                        border="1px solid"
                        borderColor="rgba(255, 255, 255, 0.1)"
                        borderRadius="xl"
                        py={4}
                        display="flex"
                        alignItems="center"
                        justifyContent="center"
                        gap={3}
                        color="white"
                        _hover={{ bg: 'rgba(255, 255, 255, 0.1)' }}
                        transition="all 0.2s"
                    >
                        <FaApple />
                        Continue with Apple
                    </Box>

                    <Flex w="full" my={2} align="center">
                        <Box flex={1} h="1px" bg="rgba(255, 255, 255, 0.2)" />
                        <Text color="rgba(255, 255, 255, 0.5)" fontSize="sm" px={4}>
                            or
                        </Text>
                        <Box flex={1} h="1px" bg="rgba(255, 255, 255, 0.2)" />
                    </Flex>

                    <Input
                        placeholder="Enter phone number"
                        bg="rgba(255, 255, 255, 0.05)"
                        border="1px solid"
                        borderColor="rgba(255, 255, 255, 0.1)"
                        borderRadius="xl"
                        color="white"
                        py={6}
                        _placeholder={{ color: 'rgba(255, 255, 255, 0.4)' }}
                        _focus={{
                            borderColor: '#7c3aed',
                            boxShadow: '0 0 0 1px #7c3aed',
                        }}
                    />

                    <Box
                        as="button"
                        w="full"
                        bg="#7c3aed"
                        color="white"
                        py={4}
                        borderRadius="xl"
                        fontWeight="600"
                        _hover={{ bg: '#6d28d9' }}
                        transition="all 0.2s"
                    >
                        Continue
                    </Box>
                </Flex>
            </Box>
        </Box>
    );
}
