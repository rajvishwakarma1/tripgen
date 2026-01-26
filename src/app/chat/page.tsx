'use client';

import { useState } from 'react';
import { Box, Flex, Text, Textarea, Input, Grid } from '@chakra-ui/react';
import { useRouter } from 'next/navigation';
import { FiArrowLeft, FiSend, FiLoader } from 'react-icons/fi';
import { COMPANION_OPTIONS } from '@/lib/constants';
import PageTransition from '@/components/layout/PageTransition';

interface Message {
    id: string;
    text: string;
    isUser: boolean;
}

export default function ChatPage() {
    const router = useRouter();
    const [messages, setMessages] = useState<Message[]>([]);
    const [step, setStep] = useState(0); // 0: initial query, 1: preferences, 2: generating, 3: result
    const [userQuery, setUserQuery] = useState('');
    const [inputValue, setInputValue] = useState('');
    const [selectedCompanions, setSelectedCompanions] = useState<string[]>([]);
    const [budget, setBudget] = useState('');
    const [notes, setNotes] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const callGeminiAPI = async (message: string, context?: object) => {
        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message, context }),
            });

            if (!response.ok) {
                throw new Error('API request failed');
            }

            const data = await response.json();
            return data.response;
        } catch (error) {
            console.error('API error:', error);
            return "I'm having trouble connecting right now. Please try again in a moment!";
        }
    };

    const handleSendMessage = async () => {
        if (!inputValue.trim() || isLoading) return;

        const userMessage = inputValue.trim();
        setUserQuery(userMessage);
        setMessages([{ id: '1', text: userMessage, isUser: true }]);
        setInputValue('');
        setIsLoading(true);

        // Get initial response from AI
        const aiResponse = await callGeminiAPI(
            `The user wants to plan: "${userMessage}". Ask them a brief follow-up question about who they're traveling with, their budget, or any preferences. Keep it conversational and short (1-2 sentences).`
        );

        setMessages(prev => [
            ...prev,
            { id: '2', text: aiResponse, isUser: false }
        ]);
        setIsLoading(false);
        setStep(1);
    };

    const handleCompanionSelect = (id: string) => {
        setSelectedCompanions(prev =>
            prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]
        );
    };

    const handleGenerateItinerary = async () => {
        setIsLoading(true);
        setStep(2);

        const companions = selectedCompanions
            .map(id => COMPANION_OPTIONS.find(o => o.id === id)?.label)
            .filter(Boolean);

        const context = {
            destination: userQuery,
            companions,
            budget,
            notes,
        };

        setMessages(prev => [
            ...prev,
            { id: '3', text: `Creating your personalized itinerary for "${userQuery}"...`, isUser: false }
        ]);

        const itinerary = await callGeminiAPI(
            `Create a detailed day-by-day travel itinerary for: ${userQuery}. 
             Include specific places to visit, restaurants, activities, and estimated costs.
             Make it practical and exciting!`,
            context
        );

        setMessages(prev => [
            ...prev.slice(0, -1), // Remove "Creating..." message
            { id: '4', text: itinerary, isUser: false }
        ]);

        setIsLoading(false);
        setStep(3);
    };

    return (
        <PageTransition>
            <Box minH="100vh" bg="linear-gradient(180deg, #0c0c1d 0%, #0a0a16 100%)">
                {/* Header */}
                <Flex
                    align="center"
                    gap={4}
                    px={5}
                    py={4}
                    borderBottom="1px solid rgba(255, 255, 255, 0.05)"
                    bg="rgba(12, 12, 29, 0.9)"
                    backdropFilter="blur(20px)"
                    position="sticky"
                    top={0}
                    zIndex={10}
                >
                    <Box
                        as="button"
                        onClick={() => router.back()}
                        color="rgba(255, 255, 255, 0.6)"
                        p={1}
                        _hover={{ color: 'white' }}
                        transition="color 0.2s"
                    >
                        <FiArrowLeft size={20} />
                    </Box>
                    <Flex direction="column" gap={0}>
                        <Text fontWeight="500" color="white" fontSize="md">
                            Plan your trip
                        </Text>
                        {userQuery && (
                            <Text fontSize="xs" color="rgba(139, 92, 246, 0.9)">
                                {userQuery}
                            </Text>
                        )}
                    </Flex>
                </Flex>

                {/* Chat Content */}
                <Flex direction="column" gap={4} p={5} pb="100px">
                    {/* Messages */}
                    {messages.map((message) => (
                        <Flex
                            key={message.id}
                            justify={message.isUser ? 'flex-end' : 'flex-start'}
                        >
                            <Box
                                maxW="85%"
                                bg={message.isUser
                                    ? 'linear-gradient(135deg, rgba(139, 92, 246, 0.9) 0%, rgba(99, 102, 241, 0.9) 100%)'
                                    : 'rgba(255, 255, 255, 0.04)'
                                }
                                border={message.isUser ? 'none' : '1px solid rgba(255, 255, 255, 0.06)'}
                                borderRadius="2xl"
                                borderBottomRightRadius={message.isUser ? 'md' : '2xl'}
                                borderBottomLeftRadius={message.isUser ? '2xl' : 'md'}
                                px={4}
                                py={3}
                            >
                                <Text
                                    color="white"
                                    fontSize="sm"
                                    lineHeight="1.6"
                                    whiteSpace="pre-wrap"
                                >
                                    {message.text}
                                </Text>
                            </Box>
                        </Flex>
                    ))}

                    {/* Loading indicator */}
                    {isLoading && (
                        <Flex align="center" gap={2} color="rgba(255, 255, 255, 0.5)">
                            <Box
                                css={{
                                    animation: 'spin 1s linear infinite',
                                    '@keyframes spin': {
                                        from: { transform: 'rotate(0deg)' },
                                        to: { transform: 'rotate(360deg)' },
                                    },
                                }}
                            >
                                <FiLoader size={16} />
                            </Box>
                            <Text fontSize="sm">Trippy AI is thinking...</Text>
                        </Flex>
                    )}

                    {/* Preferences Form */}
                    {step === 1 && !isLoading && (
                        <Box
                            bg="rgba(255, 255, 255, 0.02)"
                            border="1px solid rgba(255, 255, 255, 0.05)"
                            borderRadius="2xl"
                            p={5}
                            mt={2}
                        >
                            <Flex direction="column" gap={6}>
                                {/* Companions */}
                                <Flex direction="column" gap={3}>
                                    <Text fontSize="sm" color="rgba(255, 255, 255, 0.5)">
                                        Who&apos;s joining you?
                                    </Text>
                                    <Grid templateColumns="repeat(2, 1fr)" gap={2}>
                                        {COMPANION_OPTIONS.map((option) => {
                                            const isSelected = selectedCompanions.includes(option.id);
                                            return (
                                                <Box
                                                    key={option.id}
                                                    as="button"
                                                    onClick={() => handleCompanionSelect(option.id)}
                                                    bg={isSelected ? 'rgba(139, 92, 246, 0.15)' : 'rgba(255, 255, 255, 0.03)'}
                                                    border="1px solid"
                                                    borderColor={isSelected ? 'rgba(139, 92, 246, 0.4)' : 'rgba(255, 255, 255, 0.06)'}
                                                    borderRadius="xl"
                                                    py={3}
                                                    color="white"
                                                    fontWeight="500"
                                                    fontSize="sm"
                                                    display="flex"
                                                    alignItems="center"
                                                    justifyContent="center"
                                                    gap={2}
                                                    _hover={{
                                                        bg: isSelected ? 'rgba(139, 92, 246, 0.2)' : 'rgba(255, 255, 255, 0.05)',
                                                    }}
                                                    transition="all 0.2s"
                                                >
                                                    <Box fontSize="lg">{option.emoji}</Box>
                                                    {option.label}
                                                </Box>
                                            );
                                        })}
                                    </Grid>
                                </Flex>

                                {/* Budget */}
                                <Flex direction="column" gap={2}>
                                    <Text fontSize="sm" color="rgba(255, 255, 255, 0.5)">
                                        Budget (INR)
                                    </Text>
                                    <Box position="relative">
                                        <Box
                                            position="absolute"
                                            left={4}
                                            top="50%"
                                            transform="translateY(-50%)"
                                            color="rgba(255, 255, 255, 0.35)"
                                            fontSize="sm"
                                            pointerEvents="none"
                                        >
                                            ₹
                                        </Box>
                                        <Input
                                            type="number"
                                            placeholder="Enter amount"
                                            value={budget}
                                            onChange={(e) => setBudget(e.target.value)}
                                            bg="rgba(255, 255, 255, 0.03)"
                                            border="1px solid rgba(255, 255, 255, 0.06)"
                                            borderRadius="xl"
                                            color="white"
                                            fontSize="sm"
                                            py={5}
                                            pl={8}
                                            _placeholder={{ color: 'rgba(255, 255, 255, 0.3)' }}
                                            _focus={{
                                                borderColor: 'rgba(139, 92, 246, 0.5)',
                                                boxShadow: '0 0 0 1px rgba(139, 92, 246, 0.2)',
                                            }}
                                        />
                                    </Box>
                                </Flex>

                                {/* Notes */}
                                <Flex direction="column" gap={2}>
                                    <Text fontSize="sm" color="rgba(255, 255, 255, 0.5)">
                                        Any preferences?
                                    </Text>
                                    <Textarea
                                        placeholder="E.g., vegetarian food, adventure activities, cultural experiences..."
                                        value={notes}
                                        onChange={(e) => setNotes(e.target.value)}
                                        bg="rgba(255, 255, 255, 0.03)"
                                        border="1px solid rgba(255, 255, 255, 0.06)"
                                        borderRadius="xl"
                                        color="white"
                                        fontSize="sm"
                                        _placeholder={{ color: 'rgba(255, 255, 255, 0.3)' }}
                                        _focus={{
                                            borderColor: 'rgba(139, 92, 246, 0.5)',
                                            boxShadow: '0 0 0 1px rgba(139, 92, 246, 0.2)',
                                        }}
                                        rows={3}
                                        resize="none"
                                    />
                                </Flex>

                                {/* Generate Button */}
                                <Box
                                    as="button"
                                    bg="linear-gradient(135deg, rgba(139, 92, 246, 0.9) 0%, rgba(99, 102, 241, 0.9) 100%)"
                                    color="white"
                                    borderRadius="xl"
                                    py={4}
                                    fontWeight="500"
                                    fontSize="sm"
                                    border="1px solid rgba(255, 255, 255, 0.1)"
                                    _hover={{
                                        transform: 'translateY(-1px)',
                                        boxShadow: '0 8px 30px rgba(139, 92, 246, 0.25)',
                                    }}
                                    transition="all 0.2s"
                                    onClick={handleGenerateItinerary}
                                    opacity={isLoading ? 0.5 : 1}
                                    pointerEvents={isLoading ? 'none' : 'auto'}
                                >
                                    ✨ Generate my itinerary
                                </Box>
                            </Flex>
                        </Box>
                    )}

                    {/* New Trip Button (after generation) */}
                    {step === 3 && (
                        <Box
                            as="button"
                            bg="rgba(255, 255, 255, 0.05)"
                            border="1px solid rgba(255, 255, 255, 0.1)"
                            color="white"
                            borderRadius="xl"
                            py={4}
                            fontWeight="500"
                            fontSize="sm"
                            _hover={{ bg: 'rgba(255, 255, 255, 0.1)' }}
                            transition="all 0.2s"
                            onClick={() => {
                                setMessages([]);
                                setStep(0);
                                setUserQuery('');
                                setSelectedCompanions([]);
                                setBudget('');
                                setNotes('');
                            }}
                        >
                            Plan another trip
                        </Box>
                    )}
                </Flex>

                {/* Input */}
                {step === 0 && (
                    <Box
                        position="fixed"
                        bottom={0}
                        left={0}
                        right={0}
                        bg="rgba(12, 12, 29, 0.9)"
                        backdropFilter="blur(20px)"
                        borderTop="1px solid rgba(255, 255, 255, 0.05)"
                        p={4}
                    >
                        <Flex maxW="600px" mx="auto" position="relative">
                            <Input
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                                placeholder="Where do you want to go?"
                                bg="rgba(255, 255, 255, 0.03)"
                                border="1px solid rgba(255, 255, 255, 0.06)"
                                borderRadius="xl"
                                color="white"
                                fontSize="sm"
                                py={6}
                                _placeholder={{ color: 'rgba(255, 255, 255, 0.35)' }}
                                _focus={{
                                    borderColor: 'rgba(139, 92, 246, 0.5)',
                                    boxShadow: '0 0 0 1px rgba(139, 92, 246, 0.2)',
                                }}
                                pr="50px"
                                opacity={isLoading ? 0.5 : 1}
                                pointerEvents={isLoading ? 'none' : 'auto'}
                            />
                            <Box
                                position="absolute"
                                right={2}
                                top="50%"
                                transform="translateY(-50%)"
                                as="button"
                                onClick={handleSendMessage}
                                bg="rgba(139, 92, 246, 0.8)"
                                color="white"
                                borderRadius="lg"
                                w={9}
                                h={9}
                                display="flex"
                                alignItems="center"
                                justifyContent="center"
                                cursor={isLoading ? 'not-allowed' : 'pointer'}
                                opacity={isLoading ? 0.5 : 1}
                                _hover={{ bg: isLoading ? undefined : 'rgba(139, 92, 246, 1)' }}
                                transition="all 0.2s"
                            >
                                <FiSend size={14} />
                            </Box>
                        </Flex>
                    </Box>
                )}
            </Box>
        </PageTransition>
    );
}
