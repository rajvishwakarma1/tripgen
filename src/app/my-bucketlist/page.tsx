'use client';

import { useState } from 'react';
import { Box, Flex, Text } from '@chakra-ui/react';
import { useRouter } from 'next/navigation';
import { FiArrowLeft } from 'react-icons/fi';
import SocialCTAs from '@/components/home/SocialCTAs';
import PageTransition from '@/components/layout/PageTransition';

type TabType = 'bucketlist' | 'itineraries' | 'chats';

const TABS = [
    { id: 'bucketlist' as TabType, label: 'Your', sublabel: 'Bucketlist' },
    { id: 'itineraries' as TabType, label: 'Saved', sublabel: 'Itineraries' },
    { id: 'chats' as TabType, label: 'Previous', sublabel: 'Chats' },
];

export default function MyBucketlistPage() {
    const router = useRouter();
    const [activeTab, setActiveTab] = useState<TabType>('bucketlist');

    const renderEmptyState = () => {
        switch (activeTab) {
            case 'bucketlist':
                return (
                    <Flex direction="column" gap={6} px={2} py={10}>
                        <SocialCTAs />
                        <Flex direction="column" align="center" justify="center" textAlign="center" px={6}>
                            <Text fontSize="sm" color="rgba(255, 255, 255, 0.4)" lineHeight="1.6">
                                ✨ Your bucket list is empty. Start saving places you love!
                            </Text>
                        </Flex>
                    </Flex>
                );
            case 'itineraries':
                return (
                    <Flex direction="column" gap={6} px={2} py={10}>
                        <SocialCTAs />
                        <Flex direction="column" align="center" justify="center" textAlign="center" px={6}>
                            <Text fontSize="sm" color="rgba(255, 255, 255, 0.4)" lineHeight="1.6">
                                ✨ No saved itineraries yet.
                            </Text>
                        </Flex>
                    </Flex>
                );
            case 'chats':
                return (
                    <Flex direction="column" align="center" justify="center" textAlign="center" px={6} py={20}>
                        <Text fontSize="md" color="rgba(255, 255, 255, 0.5)">
                            No previous chats yet. Start a conversation with our AI travel advisor!
                        </Text>
                    </Flex>
                );
        }
    };

    return (
        <PageTransition>
            <Box minH="100vh" bg="#0a0a14" position="relative">
                {/* Background Gradient */}
                <Box
                    position="absolute"
                    top={0}
                    left={0}
                    right={0}
                    h="300px"
                    bg="linear-gradient(180deg, rgba(139, 92, 246, 0.3) 0%, rgba(139, 92, 246, 0.1) 50%, transparent 100%)"
                    pointerEvents="none"
                />

                {/* Header */}
                <Flex
                    align="center"
                    px={4}
                    py={4}
                    position="relative"
                    zIndex={10}
                >
                    <Box
                        as="button"
                        onClick={() => router.back()}
                        color="rgba(255, 255, 255, 0.6)"
                        _hover={{ color: 'white' }}
                        transition="color 0.2s"
                        mr={2}
                    >
                        <FiArrowLeft size={24} />
                    </Box>

                    {/* Tabs */}
                    <Flex flex={1} justify="space-around">
                        {TABS.map((tab) => (
                            <Box
                                key={tab.id}
                                as="button"
                                onClick={() => setActiveTab(tab.id)}
                                textAlign="center"
                                position="relative"
                                pb={2}
                            >
                                <Flex direction="column" align="center">
                                    <Text
                                        fontSize="xs"
                                        color={activeTab === tab.id ? 'white' : 'rgba(255, 255, 255, 0.5)'}
                                        fontWeight={activeTab === tab.id ? '500' : '400'}
                                        transition="all 0.2s"
                                    >
                                        {tab.label}
                                    </Text>
                                    <Text
                                        fontSize="sm"
                                        color={activeTab === tab.id ? 'white' : 'rgba(255, 255, 255, 0.5)'}
                                        fontWeight={activeTab === tab.id ? '600' : '400'}
                                        transition="all 0.2s"
                                    >
                                        {tab.sublabel}
                                    </Text>
                                </Flex>
                                {/* Active indicator */}
                                {activeTab === tab.id && (
                                    <Box
                                        position="absolute"
                                        bottom={0}
                                        left="50%"
                                        transform="translateX(-50%)"
                                        w="80%"
                                        h="2px"
                                        bg="white"
                                        borderRadius="full"
                                    />
                                )}
                            </Box>
                        ))}
                    </Flex>
                </Flex>

                {/* Content Area */}
                <Box pb={32} position="relative" zIndex={1}>
                    {renderEmptyState()}
                </Box>
            </Box>
        </PageTransition>
    );
}
