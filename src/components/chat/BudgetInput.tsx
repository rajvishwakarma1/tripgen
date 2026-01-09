'use client';

import {
    Box,
    Input,
    Text,
    VStack,
} from '@chakra-ui/react';

interface BudgetInputProps {
    value: string;
    onChange: (value: string) => void;
}

export default function BudgetInput({ value, onChange }: BudgetInputProps) {
    return (
        <VStack align="stretch" gap={3}>
            <Text fontWeight="600" color="white">
                Total Budget (INR)
            </Text>
            <Box position="relative">
                <Box
                    position="absolute"
                    left={3}
                    top="50%"
                    transform="translateY(-50%)"
                    color="rgba(255, 255, 255, 0.5)"
                    fontSize="lg"
                    zIndex={1}
                    pointerEvents="none"
                >
                    ₹
                </Box>
                <Input
                    type="number"
                    placeholder="What's your budget?"
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    bg="rgba(255, 255, 255, 0.05)"
                    border="1px solid"
                    borderColor="rgba(255, 255, 255, 0.1)"
                    borderRadius="xl"
                    color="white"
                    _placeholder={{ color: 'rgba(255, 255, 255, 0.4)' }}
                    _focus={{
                        borderColor: '#7c3aed',
                        boxShadow: '0 0 0 1px #7c3aed',
                    }}
                    pl={8}
                />
            </Box>
        </VStack>
    );
}
