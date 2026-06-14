import { LightningElement } from 'lwc';

const categories = [
    { name: 'Mobiles', subtitle: 'Smartphones', icon: '📱' },
    { name: 'Fashion', subtitle: 'Style picks', icon: '👟' },
    { name: 'Electronics', subtitle: 'Trending tech', icon: '🎧' },
    { name: 'Home', subtitle: 'Living essentials', icon: '🛋️' },
    { name: 'Appliances', subtitle: 'Daily helpers', icon: '🍳' },
    { name: 'Travel', subtitle: 'Quick getaways', icon: '✈️' },
    { name: 'Beauty', subtitle: 'Glow goals', icon: '✨' },
    { name: 'Toys', subtitle: 'Fun zone', icon: '🧸' }
];

const featuredProducts = [
    {
        id: 'fp-1',
        name: 'Nova X Pro 5G',
        category: 'Top-rated smartphones',
        price: 'Rs. 24,999',
        offer: 'Save Rs. 5,000 with exchange + bank offer',
        badge: 'Best Seller',
        emoji: '📲',
        visualStyle: 'background: linear-gradient(135deg, #0f62fe 0%, #8dd8ff 100%);'
    },
    {
        id: 'fp-2',
        name: 'Pulse Noise-Cancel Headset',
        category: 'Immersive audio',
        price: 'Rs. 3,499',
        offer: 'Combo deal with speakers and wearables',
        badge: '42% Off',
        emoji: '🎧',
        visualStyle: 'background: linear-gradient(135deg, #172b4d 0%, #3454d1 100%);'
    },
    {
        id: 'fp-3',
        name: 'AeroFit Smartwatch',
        category: 'Health and fitness',
        price: 'Rs. 1,999',
        offer: 'No-cost EMI starts at Rs. 334/month',
        badge: 'Hot Deal',
        emoji: '⌚',
        visualStyle: 'background: linear-gradient(135deg, #f97316 0%, #ffd166 100%);'
    },
    {
        id: 'fp-4',
        name: 'ChefMate Air Fryer',
        category: 'Kitchen upgrades',
        price: 'Rs. 5,799',
        offer: 'Extra 10% off for first-time buyers',
        badge: 'New Arrival',
        emoji: '🍟',
        visualStyle: 'background: linear-gradient(135deg, #00a86b 0%, #c7f9cc 100%);'
    }
];

const storefrontSections = [
    {
        title: 'SuperCoin Rewards',
        description: 'Spotlight loyalty points, win-back incentives, and time-boxed checkout nudges.',
        icon: '💳'
    },
    {
        title: 'Brand Mall',
        description: 'Create premium storefront islands for top labels without breaking the homepage flow.',
        icon: '🏬'
    },
    {
        title: 'Live Promotions',
        description: 'Run event-style sales with urgency bars, rotating banners, and hero countdowns.',
        icon: '⚡'
    },
    {
        title: 'Easy Returns',
        description: 'Build trust with fulfillment promises, delivery messaging, and policy reassurance.',
        icon: '📦'
    }
];

const catalogueProducts = [
    {
        id: 'cp-1',
        name: 'UrbanNest Sofa Throw',
        description: 'Soft woven accent for cozy living rooms and modern apartment makeovers.',
        price: 'Rs. 799',
        rating: '4.6',
        emoji: '🧶',
        visualStyle: 'background: linear-gradient(135deg, #fff4d6 0%, #ffc971 100%);'
    },
    {
        id: 'cp-2',
        name: 'Orbit Gaming Mouse',
        description: 'Responsive clicks, RGB edge glow, and ergonomic curves for long sessions.',
        price: 'Rs. 1,299',
        rating: '4.7',
        emoji: '🖱️',
        visualStyle: 'background: linear-gradient(135deg, #101828 0%, #98a2b3 100%);'
    },
    {
        id: 'cp-3',
        name: 'GlowDrop Skincare Kit',
        description: 'A clean daily routine bundle with serum, cleanser, and overnight hydration.',
        price: 'Rs. 1,499',
        rating: '4.8',
        emoji: '🧴',
        visualStyle: 'background: linear-gradient(135deg, #fce7f3 0%, #f9a8d4 100%);'
    },
    {
        id: 'cp-4',
        name: 'Metro Cabin Trolley',
        description: 'Lightweight hard-shell luggage built for short trips and airport sprints.',
        price: 'Rs. 2,999',
        rating: '4.5',
        emoji: '🧳',
        visualStyle: 'background: linear-gradient(135deg, #dbeafe 0%, #60a5fa 100%);'
    },
    {
        id: 'cp-5',
        name: 'BrewLab Coffee Maker',
        description: 'Compact countertop brewer with quick heat-up and simple controls.',
        price: 'Rs. 2,299',
        rating: '4.4',
        emoji: '☕',
        visualStyle: 'background: linear-gradient(135deg, #ede9fe 0%, #8b5cf6 100%);'
    },
    {
        id: 'cp-6',
        name: 'PlayBox Learning Set',
        description: 'Hands-on educational toys designed to keep young minds curious and engaged.',
        price: 'Rs. 999',
        rating: '4.9',
        emoji: '🧩',
        visualStyle: 'background: linear-gradient(135deg, #dcfce7 0%, #22c55e 100%);'
    }
];

export default class GhostKartStorefront extends LightningElement {
    categories = categories;

    featuredProducts = featuredProducts;

    storefrontSections = storefrontSections;

    catalogueProducts = catalogueProducts;
}