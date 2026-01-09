'use client';

import { Box, Input } from '@chakra-ui/react';
import { FiSearch } from 'react-icons/fi';

interface SearchBarProps {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
}

export default function SearchBar({ value, onChange, placeholder = 'Search destinations...' }: SearchBarProps) {
    return (
        <Box position="relative">
            <Box
                position="absolute"
                left={3}
                top="50%"
                transform="translateY(-50%)"
                color="rgba(255, 255, 255, 0.5)"
                zIndex={1}
                pointerEvents="none"
            >
                <FiSearch />
            </Box>
            <Input
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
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
                pl={10}
            />
        </Box>
    );
}
