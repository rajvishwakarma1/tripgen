'use client';

import { Box, Flex, Text, Grid } from '@chakra-ui/react';
import { COMPANION_OPTIONS } from '@/lib/constants';

interface CompanionSelectorProps {
    selected: string[];
    onSelect: (id: string) => void;
}

export default function CompanionSelector({ selected, onSelect }: CompanionSelectorProps) {
    return (
        <Flex direction="column" gap={3}>
            <Text color="rgba(255, 255, 255, 0.7)" fontSize="sm">
                Select one or more
            </Text>
            <Grid templateColumns="repeat(2, 1fr)" gap={3}>
                {COMPANION_OPTIONS.map((option) => {
                    const isSelected = selected.includes(option.id);
                    return (
                        <Box
                            key={option.id}
                            as="button"
                            onClick={() => onSelect(option.id)}
                            bg={isSelected ? 'rgba(124, 58, 237, 0.3)' : 'rgba(255, 255, 255, 0.05)'}
                            border="1px solid"
                            borderColor={isSelected ? '#7c3aed' : 'rgba(255, 255, 255, 0.1)'}
                            borderRadius="xl"
                            py={5}
                            color="white"
                            fontWeight="500"
                            display="flex"
                            alignItems="center"
                            justifyContent="center"
                            gap={2}
                            _hover={{
                                bg: isSelected ? 'rgba(124, 58, 237, 0.4)' : 'rgba(255, 255, 255, 0.1)',
                            }}
                            transition="all 0.2s"
                        >
                            <Box fontSize="xl">
                                {option.emoji}
                            </Box>
                            {option.label}
                        </Box>
                    );
                })}
            </Grid>
        </Flex>
    );
}
