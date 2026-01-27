'use client';

import { useState, useEffect, useRef } from 'react';
import { Box, Flex, Text, Input } from '@chakra-ui/react';
import { useRouter } from 'next/navigation';
import { FiArrowRight, FiX, FiCheck, FiRefreshCw } from 'react-icons/fi';
import { APP_NAME } from '@/lib/constants';
import { useAuth } from '@/context/AuthContext';

type AuthStep = 'phone' | 'otp';

interface Country {
    code: string;
    name: string;
    dialCode: string;
}

// Flag component using flag images from CDN
const CountryFlag = ({ countryCode }: { countryCode: string }) => {
    return (
        <Box
            w={6}
            h={4}
            borderRadius="sm"
            overflow="hidden"
            display="flex"
            alignItems="center"
            justifyContent="center"
            bg="rgba(255, 255, 255, 0.1)"
        >
            <img
                src={`https://flagcdn.com/w40/${countryCode.toLowerCase()}.png`}
                alt={countryCode}
                style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                }}
            />
        </Box>
    );
};

const COUNTRIES: Country[] = [
    { code: 'IN', name: 'India', dialCode: '+91' },
    { code: 'US', name: 'United States', dialCode: '+1' },
    { code: 'GB', name: 'United Kingdom', dialCode: '+44' },
    { code: 'CA', name: 'Canada', dialCode: '+1' },
    { code: 'AU', name: 'Australia', dialCode: '+61' },
    { code: 'AE', name: 'UAE', dialCode: '+971' },
    { code: 'SG', name: 'Singapore', dialCode: '+65' },
    { code: 'MY', name: 'Malaysia', dialCode: '+60' },
    { code: 'DE', name: 'Germany', dialCode: '+49' },
    { code: 'FR', name: 'France', dialCode: '+33' },
    { code: 'IT', name: 'Italy', dialCode: '+39' },
    { code: 'ES', name: 'Spain', dialCode: '+34' },
    { code: 'NL', name: 'Netherlands', dialCode: '+31' },
    { code: 'BE', name: 'Belgium', dialCode: '+32' },
    { code: 'CH', name: 'Switzerland', dialCode: '+41' },
    { code: 'AT', name: 'Austria', dialCode: '+43' },
    { code: 'SE', name: 'Sweden', dialCode: '+46' },
    { code: 'NO', name: 'Norway', dialCode: '+47' },
    { code: 'DK', name: 'Denmark', dialCode: '+45' },
    { code: 'FI', name: 'Finland', dialCode: '+358' },
    { code: 'PL', name: 'Poland', dialCode: '+48' },
    { code: 'PT', name: 'Portugal', dialCode: '+351' },
    { code: 'GR', name: 'Greece', dialCode: '+30' },
    { code: 'IE', name: 'Ireland', dialCode: '+353' },
    { code: 'NZ', name: 'New Zealand', dialCode: '+64' },
    { code: 'ZA', name: 'South Africa', dialCode: '+27' },
    { code: 'BR', name: 'Brazil', dialCode: '+55' },
    { code: 'MX', name: 'Mexico', dialCode: '+52' },
    { code: 'AR', name: 'Argentina', dialCode: '+54' },
    { code: 'CL', name: 'Chile', dialCode: '+56' },
    { code: 'CO', name: 'Colombia', dialCode: '+57' },
    { code: 'JP', name: 'Japan', dialCode: '+81' },
    { code: 'KR', name: 'South Korea', dialCode: '+82' },
    { code: 'CN', name: 'China', dialCode: '+86' },
    { code: 'HK', name: 'Hong Kong', dialCode: '+852' },
    { code: 'TW', name: 'Taiwan', dialCode: '+886' },
    { code: 'TH', name: 'Thailand', dialCode: '+66' },
    { code: 'ID', name: 'Indonesia', dialCode: '+62' },
    { code: 'PH', name: 'Philippines', dialCode: '+63' },
    { code: 'VN', name: 'Vietnam', dialCode: '+84' },
    { code: 'PK', name: 'Pakistan', dialCode: '+92' },
    { code: 'BD', name: 'Bangladesh', dialCode: '+880' },
    { code: 'LK', name: 'Sri Lanka', dialCode: '+94' },
    { code: 'NP', name: 'Nepal', dialCode: '+977' },
    { code: 'SA', name: 'Saudi Arabia', dialCode: '+966' },
    { code: 'QA', name: 'Qatar', dialCode: '+974' },
    { code: 'KW', name: 'Kuwait', dialCode: '+965' },
    { code: 'BH', name: 'Bahrain', dialCode: '+973' },
    { code: 'OM', name: 'Oman', dialCode: '+968' },
    { code: 'EG', name: 'Egypt', dialCode: '+20' },
    { code: 'TR', name: 'Turkey', dialCode: '+90' },
    { code: 'IL', name: 'Israel', dialCode: '+972' },
    { code: 'RU', name: 'Russia', dialCode: '+7' },
    { code: 'UA', name: 'Ukraine', dialCode: '+380' },
];

export default function WhatsAppAuthPage() {
    const router = useRouter();
    const { refreshUser } = useAuth();
    const dropdownRef = useRef<HTMLDivElement>(null);
    const [step, setStep] = useState<AuthStep>('phone');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [selectedCountry, setSelectedCountry] = useState<Country>(COUNTRIES[0]); // Default to India
    const [showCountryDropdown, setShowCountryDropdown] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const otpRefs = useRef<(HTMLInputElement | null)[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    // Handle clicks outside the dropdown to close it
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setShowCountryDropdown(false);
                setSearchQuery('');
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const filteredCountries = COUNTRIES.filter(country =>
        country.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        country.dialCode.includes(searchQuery)
    );

    const fullPhoneNumber = `${selectedCountry.dialCode}${phoneNumber.replace(/\s/g, '')}`;

    const handleSendOTP = async () => {
        const cleanNumber = phoneNumber.replace(/\s/g, '');
        if (!cleanNumber || cleanNumber.length < 10) {
            setError('Please enter a valid 10-digit phone number');
            return;
        }

        setIsLoading(true);
        setError('');

        try {
            const response = await fetch('/api/auth/whatsapp/send-otp', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ phone: fullPhoneNumber }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Failed to send OTP');
            }

            // Move to OTP step
            setStep('otp');

            // Show dev OTP in console (only in development)
            if (data.devOtp) {
                console.log('Dev OTP:', data.devOtp);
            }

        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to send OTP');
        } finally {
            setIsLoading(false);
        }
    };

    const handleVerifyOTP = async (finalOtp?: string) => {
        const otpValue = finalOtp || otp.join('');
        if (!otpValue || otpValue.length !== 6) {
            setError('Please enter the 6-digit OTP');
            return;
        }

        setIsLoading(true);
        setError('');

        try {
            const response = await fetch('/api/auth/whatsapp/verify-otp', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ phone: fullPhoneNumber, otp: otpValue }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Invalid OTP');
            }

            // Refresh the auth context to update profile icon
            await refreshUser();

            // Login successful - redirect based on whether new user
            if (data.user?.isNewUser) {
                router.push(`/auth/onboarding?phone=${encodeURIComponent(fullPhoneNumber)}`);
            } else {
                // Existing user goes to home
                router.push('/');
            }

        } catch (err) {
            setError(err instanceof Error ? err.message : 'Verification failed');
        } finally {
            setIsLoading(false);
        }
    };

    const handleOtpChange = (index: number, value: string) => {
        if (!/^\d*$/.test(value)) return;

        const newOtp = [...otp];
        newOtp[index] = value.slice(-1);
        setOtp(newOtp);

        // Move focus to next input
        if (value && index < 5) {
            otpRefs.current[index + 1]?.focus();
        }

        // Auto verify if all fields filled
        if (newOtp.every(digit => digit !== '')) {
            handleVerifyOTP(newOtp.join(''));
        }
    };

    const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            otpRefs.current[index - 1]?.focus();
        }
    };

    const handleResendOTP = async () => {
        setOtp(['', '', '', '', '', '']);
        setError('');
        await handleSendOTP();
    };

    return (
        <Box minH="100vh" bg="#0a0a14" position="relative" overflow="hidden">
            {/* Header */}
            <Flex
                justify="space-between"
                align="center"
                px={5}
                py={4}
                position="relative"
                zIndex={10}
            >
                {/* App Logo */}
                <Flex
                    align="center"
                    gap={2}
                    bg="rgba(139, 92, 246, 0.9)"
                    px={3}
                    py={1.5}
                    borderRadius="lg"
                >
                    <Box
                        w={5}
                        h={5}
                        bg="white"
                        borderRadius="md"
                        display="flex"
                        alignItems="center"
                        justifyContent="center"
                        fontSize="xs"
                    >
                        ✈️
                    </Box>
                    <Text color="white" fontWeight="600" fontSize="sm">
                        {APP_NAME}
                    </Text>
                </Flex>

                {/* Close Button */}
                <Box
                    as="button"
                    onClick={() => router.push('/')}
                    color="rgba(255, 255, 255, 0.5)"
                    _hover={{ color: 'white' }}
                    transition="color 0.2s"
                >
                    <FiX size={24} />
                </Box>
            </Flex>

            {/* Phone Mockup Illustration */}
            <Box position="relative" h="360px" mt={4}>
                {/* Background glow */}
                <Box
                    position="absolute"
                    top="50%"
                    left="50%"
                    transform="translate(-50%, -50%)"
                    w="300px"
                    h="300px"
                    bg="radial-gradient(circle, rgba(139, 92, 246, 0.25) 0%, transparent 70%)"
                    borderRadius="full"
                    filter="blur(40px)"
                />

                {/* Phone frame */}
                <Box
                    position="absolute"
                    top="50%"
                    left="50%"
                    transform="translate(-50%, -50%)"
                    w="200px"
                    h="320px"
                    bg="linear-gradient(145deg, #1a1a2e 0%, #16162a 100%)"
                    borderRadius="3xl"
                    border="3px solid rgba(255, 255, 255, 0.08)"
                    boxShadow="0 30px 60px rgba(0, 0, 0, 0.5)"
                    overflow="hidden"
                >
                    {/* Status bar */}
                    <Flex justify="center" py={2}>
                        <Box w="60px" h="5px" bg="rgba(255, 255, 255, 0.1)" borderRadius="full" />
                    </Flex>

                    {/* Chat content */}
                    <Flex direction="column" p={3} gap={3} h="calc(100% - 40px)">
                        {/* AI Bot avatar */}
                        <Flex direction="column" align="center" gap={2} py={4}>
                            <Box position="relative">
                                <Flex
                                    w={16}
                                    h={16}
                                    bg="linear-gradient(135deg, #8b5cf6 0%, #a855f7 100%)"
                                    borderRadius="full"
                                    align="center"
                                    justify="center"
                                    boxShadow="0 0 30px rgba(139, 92, 246, 0.5)"
                                >
                                    <Text fontSize="2xl">🤖</Text>
                                </Flex>
                                {/* Sparkles */}
                                <Box position="absolute" top="-2px" right="-2px" fontSize="xs">✨</Box>
                                <Box position="absolute" bottom="-2px" left="-2px" fontSize="xs">✨</Box>
                            </Box>
                            <Text fontSize="xs" color="rgba(255, 255, 255, 0.6)" textAlign="center">
                                Your AI Travel Buddy
                            </Text>
                        </Flex>

                        {/* Chat skeleton */}
                        <Flex direction="column" gap={2}>
                            <Box w="70%" h={3} bg="rgba(139, 92, 246, 0.2)" borderRadius="full" />
                            <Box w="50%" h={3} bg="rgba(139, 92, 246, 0.15)" borderRadius="full" />
                            <Box w="80%" h={3} bg="rgba(139, 92, 246, 0.1)" borderRadius="full" alignSelf="flex-end" />
                        </Flex>
                    </Flex>
                </Box>

                {/* Floating itinerary card */}
                <Box
                    position="absolute"
                    top="60%"
                    right="15%"
                    bg="rgba(139, 92, 246, 0.9)"
                    px={3}
                    py={2}
                    borderRadius="lg"
                    fontSize="xs"
                    color="white"
                    fontWeight="500"
                    boxShadow="0 10px 30px rgba(139, 92, 246, 0.3)"
                    transform="rotate(3deg)"
                >
                    📍 Custom 10 Day itinerary
                </Box>
            </Box>

            {/* Bottom Section */}
            <Box
                position="absolute"
                bottom={0}
                left={0}
                right={0}
                bg="#0a0a14"
                px={6}
                pt={6}
                pb={10}
            >
                <Flex direction="column" gap={4} maxW="360px" mx="auto">
                    {/* Title */}
                    {step === 'phone' && (
                        <Flex align="center" justify="center" gap={2}>
                            <Text color="white" fontSize="lg" fontWeight="600">
                                Sign in with
                            </Text>
                            <Text color="#25D366" fontSize="lg" fontWeight="700">
                                WhatsApp
                            </Text>
                        </Flex>
                    )}

                    {/* Error Message */}
                    {error && (
                        <Box
                            bg="rgba(239, 68, 68, 0.1)"
                            border="1px solid rgba(239, 68, 68, 0.3)"
                            borderRadius="lg"
                            px={3}
                            py={2}
                        >
                            <Text color="red.400" fontSize="sm" textAlign="center">
                                {error}
                            </Text>
                        </Box>
                    )}

                    {step === 'phone' ? (
                        /* Phone Input */
                        <Box
                            bg="rgba(255, 255, 255, 0.04)"
                            border="none"
                            borderRadius="xl"
                            p={3}
                        >
                            <Flex align="center" gap={3}>
                                {/* Country Selector */}
                                <Box position="relative" ref={dropdownRef}>
                                    <Flex
                                        align="center"
                                        gap={2}
                                        color="rgba(255, 255, 255, 0.7)"
                                        cursor="pointer"
                                        flexShrink={0}
                                        onClick={() => setShowCountryDropdown(!showCountryDropdown)}
                                        _hover={{ color: 'white' }}
                                        transition="all 0.2s"
                                    >
                                        {/* Selected Country Flag */}
                                        <CountryFlag countryCode={selectedCountry.code} />
                                        <Text fontSize="xs" color="rgba(255, 255, 255, 0.5)">▼</Text>
                                    </Flex>

                                    {/* Dropdown */}
                                    {showCountryDropdown && (
                                        <Box
                                            position="absolute"
                                            bottom="100%"
                                            left={0}
                                            mb={2}
                                            bg="#1a1a2e"
                                            border="1px solid rgba(255, 255, 255, 0.1)"
                                            borderRadius="xl"
                                            boxShadow="0 -10px 40px rgba(0, 0, 0, 0.5)"
                                            zIndex={10000}
                                            minW="250px"
                                            overflow="hidden"
                                        >
                                            {/* Search Bar */}
                                            <Box p={3} borderBottom="1px solid rgba(255, 255, 255, 0.08)">
                                                <Input
                                                    placeholder="Search country or code..."
                                                    value={searchQuery}
                                                    onChange={(e) => setSearchQuery(e.target.value)}
                                                    autoFocus
                                                    size="sm"
                                                    bg="rgba(255, 255, 255, 0.05)"
                                                    border="none"
                                                    color="white"
                                                    _focus={{ boxShadow: 'none', bg: 'rgba(255, 255, 255, 0.08)' }}
                                                    _placeholder={{ color: 'rgba(255, 255, 255, 0.3)' }}
                                                />
                                            </Box>

                                            {/* Country List */}
                                            <Box
                                                maxH="240px"
                                                overflowY="auto"
                                                css={{
                                                    '&::-webkit-scrollbar': {
                                                        width: '6px',
                                                    },
                                                    '&::-webkit-scrollbar-track': {
                                                        background: 'rgba(255, 255, 255, 0.05)',
                                                        borderRadius: '10px',
                                                    },
                                                    '&::-webkit-scrollbar-thumb': {
                                                        background: 'rgba(139, 92, 246, 0.5)',
                                                        borderRadius: '10px',
                                                    },
                                                }}
                                            >
                                                {filteredCountries.length > 0 ? (
                                                    filteredCountries.map((country) => (
                                                        <Flex
                                                            key={country.code}
                                                            align="center"
                                                            gap={3}
                                                            px={4}
                                                            py={3}
                                                            cursor="pointer"
                                                            bg={selectedCountry.code === country.code ? 'rgba(139, 92, 246, 0.2)' : 'transparent'}
                                                            _hover={{ bg: 'rgba(139, 92, 246, 0.15)' }}
                                                            transition="all 0.2s"
                                                            onClick={() => {
                                                                setSelectedCountry(country);
                                                                setShowCountryDropdown(false);
                                                                setSearchQuery('');
                                                            }}
                                                        >
                                                            <CountryFlag countryCode={country.code} />
                                                            <Flex direction="column" flex={1}>
                                                                <Text fontSize="sm" color="white" fontWeight="500">
                                                                    {country.name}
                                                                </Text>
                                                                <Text fontSize="xs" color="rgba(255, 255, 255, 0.5)">
                                                                    {country.dialCode}
                                                                </Text>
                                                            </Flex>
                                                        </Flex>
                                                    ))
                                                ) : (
                                                    <Box p={4} textAlign="center">
                                                        <Text fontSize="xs" color="rgba(255, 255, 255, 0.4)">
                                                            No countries found
                                                        </Text>
                                                    </Box>
                                                )}
                                            </Box>
                                        </Box>
                                    )}
                                </Box>

                                {/* Divider */}
                                <Box w="1px" h={6} bg="rgba(255, 255, 255, 0.1)" />

                                {/* Phone Input */}
                                <Flex align="center" flex={1} gap={1}>
                                    <Text color="rgba(255, 255, 255, 0.5)" fontSize="sm">
                                        {selectedCountry.dialCode}
                                    </Text>
                                    <Input
                                        type="tel"
                                        placeholder="98765 -----"
                                        value={phoneNumber}
                                        onChange={(e) => {
                                            const val = e.target.value.replace(/\D/g, '');
                                            // Format as XXXXX XXXXX
                                            const formatted = val.length > 5
                                                ? `${val.slice(0, 5)} ${val.slice(5, 10)}`
                                                : val;
                                            setPhoneNumber(formatted);
                                            setError('');
                                        }}
                                        bg="transparent"
                                        border="none"
                                        outline="none"
                                        color="white"
                                        fontSize="sm"
                                        p={0}
                                        _placeholder={{ color: 'rgba(255, 255, 255, 0.35)' }}
                                        _focus={{ boxShadow: 'none', outline: 'none' }}
                                        maxLength={11}
                                        disabled={isLoading}
                                    />
                                </Flex>

                                {/* Submit Arrow */}
                                <Box
                                    as="button"
                                    onClick={() => !isLoading && handleSendOTP()}
                                    color={isLoading ? 'rgba(255, 255, 255, 0.3)' : 'rgba(255, 255, 255, 0.6)'}
                                    _hover={{ color: isLoading ? 'rgba(255, 255, 255, 0.3)' : 'white' }}
                                    transition="color 0.2s"
                                    cursor={isLoading ? 'not-allowed' : 'pointer'}
                                >
                                    <FiArrowRight size={20} />
                                </Box>
                            </Flex>
                        </Box>
                    ) : (
                        /* OTP Input - Redesigned */
                        <Flex direction="column" gap={6}>
                            <Flex direction="column" gap={2}>
                                <Flex align="center" gap={3}>
                                    <Box
                                        as="button"
                                        onClick={() => setStep('phone')}
                                        color="white"
                                        _hover={{ opacity: 0.8 }}
                                    >
                                        <FiArrowRight style={{ transform: 'rotate(180deg)' }} size={24} />
                                    </Box>
                                    <Flex align="center" gap={2}>
                                        <Text color="white" fontSize="xl" fontWeight="600">
                                            Verify
                                        </Text>
                                        <Text color="#25D366" fontSize="xl" fontWeight="700">
                                            Whatsapp
                                        </Text>
                                        <Text color="white" fontSize="xl" fontWeight="600">
                                            Code
                                        </Text>
                                    </Flex>
                                </Flex>
                                <Text fontSize="sm" color="rgba(255, 255, 255, 0.5)" lineHeight="1.6">
                                    Please enter the code we just sent to your whatsapp{' '}
                                    <Text as="span" color="#8b5cf6" fontWeight="500">
                                        {selectedCountry.dialCode}******{phoneNumber.replace(/\s/g, '').slice(-3)}
                                    </Text>
                                </Text>
                            </Flex>

                            {/* Digits Boxes */}
                            <Flex justify="space-between" gap={2}>
                                {otp.map((digit, index) => (
                                    <Box
                                        key={index}
                                        flex={1}
                                        aspectRatio={1}
                                        bg="rgba(255, 255, 255, 0.04)"
                                        border="1px solid"
                                        borderColor={digit ? 'rgba(37, 211, 102, 0.5)' : 'rgba(255, 255, 255, 0.08)'}
                                        borderRadius="2xl"
                                        position="relative"
                                        _focusWithin={{
                                            borderColor: '#25D366',
                                            bg: 'rgba(37, 211, 102, 0.05)'
                                        }}
                                        transition="all 0.2s"
                                    >
                                        <Input
                                            ref={(el) => { otpRefs.current[index] = el; }}
                                            type="text"
                                            inputMode="numeric"
                                            maxLength={1}
                                            value={digit}
                                            onChange={(e) => handleOtpChange(index, e.target.value)}
                                            onKeyDown={(e) => handleKeyDown(index, e)}
                                            bg="transparent"
                                            border="none"
                                            outline="none"
                                            _focus={{ boxShadow: 'none', outline: 'none' }}
                                            textAlign="center"
                                            fontSize="xl"
                                            fontWeight="600"
                                            color="white"
                                            w="full"
                                            h="full"
                                            autoFocus={index === 0}
                                        />
                                        {!digit && (
                                            <Box
                                                position="absolute"
                                                top="50%"
                                                left="50%"
                                                transform="translate(-50%, -50%)"
                                                w="12px"
                                                h="2px"
                                                bg="rgba(255, 255, 255, 0.2)"
                                                pointerEvents="none"
                                            />
                                        )}
                                    </Box>
                                ))}
                            </Flex>

                            {/* Resend Footer */}
                            <Flex justify="space-between" align="center">
                                <Text fontSize="md" color="rgba(255, 255, 255, 0.6)" fontWeight="500">
                                    Didn't receive OTP?
                                </Text>
                                <Box
                                    as="button"
                                    onClick={() => !isLoading && handleResendOTP()}
                                    color="#8b5cf6"
                                    fontSize="md"
                                    fontWeight="600"
                                    _hover={{ opacity: 0.8 }}
                                    cursor={isLoading ? 'not-allowed' : 'pointer'}
                                >
                                    RESEND
                                </Box>
                            </Flex>

                            {/* Terms of Service */}
                            <Text
                                fontSize="xs"
                                color="rgba(255, 255, 255, 0.4)"
                                textAlign="center"
                                mt={2}
                            >
                                By continuing, you agree to our{' '}
                                <Text as="span" textDecoration="underline" cursor="pointer">
                                    Terms of Service
                                </Text>
                            </Text>
                        </Flex>
                    )}
                </Flex>
            </Box>
        </Box>
    );
}
