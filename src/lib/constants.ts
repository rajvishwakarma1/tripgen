// Sample travel carousel data
export const HOME_CAROUSEL_DATA = [
    {
        query: 'Ultimate 10-day cherry blossom itinerary for Japan!',
        image: '/images/carousel/japan-cherry-blossom.webp'
    },
    {
        query: 'Where can I go for a romantic weekend getaway in September?',
        image: '/images/carousel/romantic-getaway.webp'
    },
    {
        query: 'Best adventure destinations in South America',
        image: '/images/carousel/south-america.webp'
    },
    {
        query: 'Family-friendly beach vacation in Southeast Asia',
        image: '/images/carousel/beach-vacation.webp'
    },
    {
        query: 'Budget backpacking route through Europe',
        image: '/images/carousel/europe-backpacking.webp'
    },
];

export const SAMPLE_QUERIES = HOME_CAROUSEL_DATA.map(d => d.query);

// Sample trending videos data
export const TRENDING_VIDEOS = [
    {
        id: '1',
        thumbnail: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=400&q=80',
        title: 'New favorite meal of the trip unlocked...',
        location: 'Japan',
        likes: 12340,
    },
    {
        id: '2',
        thumbnail: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=400&q=80',
        title: 'JAPAN SOUVENIRS THAT I NEVER...',
        location: 'Japan',
        likes: 8920,
    },
    {
        id: '3',
        thumbnail: 'https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?w=400&q=80',
        title: '5 photo spots in Tokyo you NEED to...',
        location: 'Japan',
        likes: 15670,
    },
    {
        id: '4',
        thumbnail: 'https://images.unsplash.com/photo-1480796927426-f609979314bd?w=400&q=80',
        title: 'Behind the glow of a vending machine lie...',
        location: 'Japan',
        likes: 6780,
    },
    {
        id: '5',
        thumbnail: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=400&q=80',
        title: 'Cherry blossom season is magical...',
        location: 'Japan',
        likes: 23450,
    },
    {
        id: '6',
        thumbnail: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=400&q=80',
        title: 'Hidden gems in Tokyo you must visit...',
        location: 'Japan',
        likes: 11230,
    },
];

// Navigation items for bottom nav
export const NAV_ITEMS = [
    { id: 'home', label: 'Home', path: '/' },
    { id: 'videos', label: 'Videos', path: '/trending' },
    { id: 'bucketlist', label: 'Bucketlist', path: '/bucketlist' },
];

// Companion options for chat
export const COMPANION_OPTIONS = [
    { id: 'partner', label: 'Partner', emoji: '💑' },
    { id: 'family', label: 'Family', emoji: '👨‍👩‍👧‍👦' },
    { id: 'friends', label: 'Friends', emoji: '👥' },
    { id: 'solo', label: 'Solo', emoji: '🧳' },
];

// App branding
export const APP_NAME = 'Trippy AI';
export const APP_TAGLINE = 'Your AI travel buddy!';
export const INSTAGRAM_PAGE = 'https://instagram.com/trippyai';
export const WHATSAPP_NUMBER = '919876543210'; // Replace with your actual WhatsApp business number
