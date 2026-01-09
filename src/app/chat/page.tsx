'use client';

import { useState, useEffect } from 'react';
import { Box, Flex, Text, Textarea } from '@chakra-ui/react';
import { useRouter } from 'next/navigation';
import { FiArrowLeft, FiMessageCircle } from 'react-icons/fi';
import GlassCard from '@/components/ui/GlassCard';
import MessageBubble from '@/components/chat/MessageBubble';
import CompanionSelector from '@/components/chat/CompanionSelector';
import BudgetInput from '@/components/chat/BudgetInput';
import ChatInput from '@/components/chat/ChatInput';

interface Message {
    id: string;
    text: string;
    isUser: boolean;
    timestamp: string;
}

export default function ChatPage() {
    const router = useRouter();
    const [messages, setMessages] = useState<Message[]>([]);
    const [step, setStep] = useState(0); // 0: initial, 1: companions, 2: budget, 3: notes
    const [userQuery, setUserQuery] = useState('');
    const [selectedCompanions, setSelectedCompanions] = useState<string[]>([]);
    const [budget, setBudget] = useState('');
    const [notes, setNotes] = useState('');
    const [currentTime, setCurrentTime] = useState('');

    useEffect(() => {
        // Update time on client side only
        const updateTime = () => {
            setCurrentTime(
                new Date().toLocaleTimeString('en-US', {
                    hour: 'numeric',
                    minute: '2-digit',
                    hour12: true,
                }) + ', ' + new Date().toLocaleDateString('en-US', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                })
            );
        };
        updateTime();
    }, [step, messages]);

    const getCurrentTime = () => {
        return new Date().toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: '2-digit',
            hour12: true,
        }) + ', ' + new Date().toLocaleDateString('en-US', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
        });
    };

    const handleSendMessage = (message: string) => {
        if (step === 0) {
            setUserQuery(message);
            setMessages([
                {
                    id: '1',
                    text: message,
                    isUser: true,
                    timestamp: getCurrentTime(),
                },
            ]);

            // Simulate AI response
            setTimeout(() => {
                setMessages((prev) => [
                    ...prev,
                    {
                        id: '2',
                        text: `Great! Let me help you plan "${message}". First, who will you be traveling with?`,
                        isUser: false,
                        timestamp: getCurrentTime(),
                    },
                ]);
                setStep(1);
            }, 1000);
        }
    };

    const handleCompanionSelect = (id: string) => {
        setSelectedCompanions((prev) =>
            prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
        );
    };

    const handleSavePreferences = () => {
        router.push('/');
        // In a real app, this would save to backend and generate itinerary
    };

    return (
        <Box minH="100vh" pb="80px">
            {/* Header */}
            <Flex
                align="center"
                justify="space-between"
                px={4}
                py={3}
                borderBottom="1px solid"
                borderColor="rgba(255, 255, 255, 0.1)"
                bg="rgba(10, 15, 31, 0.95)"
                backdropFilter="blur(16px)"
                position="sticky"
                top={0}
                zIndex={10}
            >
                <Flex align="center" gap={3}>
                    <Box
                        as="button"
                        onClick={() => router.back()}
                        color="white"
                        p={2}
                        borderRadius="lg"
                        _hover={{ bg: 'rgba(255, 255, 255, 0.1)' }}
                    >
                        <FiArrowLeft size={20} />
                    </Box>
                    <Flex direction="column" gap={0}>
                        <Text fontWeight="600" color="white">
                            Plan with TripGen AI
                        </Text>
                        {userQuery && (
                            <Text fontSize="xs" color="#7c3aed">
                                {userQuery}
                            </Text>
                        )}
                    </Flex>
                </Flex>
                <FiMessageCircle size={20} color="white" />
            </Flex>

            {/* Chat Content */}
            <Flex direction="column" gap={4} p={4}>
                {/* Messages */}
                {messages.map((message) => (
                    <MessageBubble
                        key={message.id}
                        message={message.text}
                        isUser={message.isUser}
                        timestamp={message.timestamp}
                    />
                ))}

                {/* Step-based Forms */}
                {step >= 1 && (
                    <GlassCard mt={4}>
                        <Flex direction="column" gap={6}>
                            {/* Companion Selector */}
                            <CompanionSelector
                                selected={selectedCompanions}
                                onSelect={handleCompanionSelect}
                            />

                            {/* Budget Input */}
                            <BudgetInput value={budget} onChange={setBudget} />

                            {/* Additional Notes */}
                            <Flex direction="column" gap={2}>
                                <Text fontWeight="600" color="white">
                                    Additional Notes
                                </Text>
                                <Textarea
                                    placeholder="Any other preferences?"
                                    value={notes}
                                    onChange={(e) => setNotes(e.target.value)}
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
                                    rows={3}
                                />
                            </Flex>

                            {/* Save Button */}
                            <Box
                                as="button"
                                bg="rgba(255, 255, 255, 0.1)"
                                color="white"
                                borderRadius="xl"
                                py={4}
                                fontWeight="600"
                                _hover={{ bg: 'rgba(255, 255, 255, 0.2)' }}
                                transition="all 0.2s"
                                onClick={handleSavePreferences}
                            >
                                Save preferences
                            </Box>
                        </Flex>
                    </GlassCard>
                )}

                {/* Timestamp */}
                {step >= 1 && currentTime && (
                    <Text fontSize="xs" color="rgba(255, 255, 255, 0.5)" textAlign="center">
                        {currentTime}
                    </Text>
                )}
            </Flex>

            {/* Chat Input */}
            {step === 0 && <ChatInput onSend={handleSendMessage} />}
        </Box>
    );
}
