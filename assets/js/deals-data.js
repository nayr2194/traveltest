
// Travelwaygo Deals Data
// All images referenced from /assets/img/ for easy replacement

const flightDeals = [
    { 
        id: 1, 
        route: "Riyadh → Manila", 
        from: "RUH", 
        to: "MNL", 
        price: "1200", 
        currency: "SAR",
        image: "/assets/img/deals/route-01.jpg",
        airline: "Saudi Airlines",
        dates: "Mar 15 - Mar 22"
    },
    { 
        id: 2, 
        route: "Dubai → Cebu", 
        from: "DXB", 
        to: "CEB", 
        price: "450", 
        currency: "AED",
        image: "/assets/img/deals/route-02.jpg",
        airline: "Emirates",
        dates: "Apr 10 - Apr 17"
    },
    { 
        id: 3, 
        route: "Doha → Davao", 
        from: "DOH", 
        to: "DVO", 
        price: "950", 
        currency: "QAR",
        image: "/assets/img/deals/route-03.jpg",
        airline: "Qatar Airways",
        dates: "May 5 - May 12"
    },
    { 
        id: 4, 
        route: "Kuwait → Manila", 
        from: "KWI", 
        to: "MNL", 
        price: "85", 
        currency: "KWD",
        image: "/assets/img/deals/route-04.jpg",
        airline: "Kuwait Airways",
        dates: "Jun 20 - Jun 27"
    },
    { 
        id: 5, 
        route: "Manila → Bangkok", 
        from: "MNL", 
        to: "BKK", 
        price: "5200", 
        currency: "PHP",
        image: "/assets/img/deals/route-05.jpg",
        airline: "Philippine Airlines",
        dates: "Jul 8 - Jul 15"
    },
    { 
        id: 6, 
        route: "Bahrain → Manila", 
        from: "BAH", 
        to: "MNL", 
        price: "180", 
        currency: "BHD",
        image: "/assets/img/deals/route-06.jpg",
        airline: "Gulf Air",
        dates: "Aug 12 - Aug 19"
    },
    { 
        id: 7, 
        route: "Muscat → Cebu", 
        from: "MCT", 
        to: "CEB", 
        price: "220", 
        currency: "OMR",
        image: "/assets/img/deals/route-07.jpg",
        airline: "Oman Air",
        dates: "Sep 3 - Sep 10"
    },
    { 
        id: 8, 
        route: "Jeddah → Davao", 
        from: "JED", 
        to: "DVO", 
        price: "1350", 
        currency: "SAR",
        image: "/assets/img/deals/route-08.jpg",
        airline: "Saudi Airlines",
        dates: "Oct 18 - Oct 25"
    },
    { 
        id: 9, 
        route: "Abu Dhabi → Manila", 
        from: "AUH", 
        to: "MNL", 
        price: "520", 
        currency: "AED",
        image: "/assets/img/deals/route-09.jpg",
        airline: "Etihad",
        dates: "Nov 7 - Nov 14"
    },
    { 
        id: 10, 
        route: "Cebu → Singapore", 
        from: "CEB", 
        to: "SIN", 
        price: "8500", 
        currency: "PHP",
        image: "/assets/img/deals/route-10.jpg",
        airline: "Cebu Pacific",
        dates: "Dec 1 - Dec 8"
    },
    { 
        id: 11, 
        route: "Manila → Dubai", 
        from: "MNL", 
        to: "DXB", 
        price: "28000", 
        currency: "PHP",
        image: "/assets/img/deals/route-11.jpg",
        airline: "Emirates",
        dates: "Jan 15 - Jan 22"
    },
    { 
        id: 12, 
        route: "Davao → Riyadh", 
        from: "DVO", 
        to: "RUH", 
        price: "14500", 
        currency: "PHP",
        image: "/assets/img/deals/route-12.jpg",
        airline: "Philippine Airlines",
        dates: "Feb 20 - Feb 27"
    }
];

const hotelDeals = [
    {
        id: 1,
        name: "Manila Grand Hotel",
        location: "Makati, Manila",
        price: "3500",
        currency: "PHP",
        image: "/assets/img/deals/hotel-01.jpg",
        rating: 4.5,
        nights: 2
    },
    {
        id: 2,
        name: "Cebu Beach Resort",
        location: "Mactan, Cebu",
        price: "4200",
        currency: "PHP",
        image: "/assets/img/deals/hotel-02.jpg",
        rating: 4.8,
        nights: 3
    },
    {
        id: 3,
        name: "Davao City Suites",
        location: "Davao City",
        price: "2800",
        currency: "PHP",
        image: "/assets/img/deals/hotel-03.jpg",
        rating: 4.2,
        nights: 2
    },
    {
        id: 4,
        name: "Bangkok Riverside",
        location: "Bangkok, Thailand",
        price: "1800",
        currency: "PHP",
        image: "/assets/img/deals/hotel-04.jpg",
        rating: 4.6,
        nights: 2
    },
    {
        id: 5,
        name: "Singapore Marina",
        location: "Singapore",
        price: "5500",
        currency: "PHP",
        image: "/assets/img/deals/hotel-05.jpg",
        rating: 4.9,
        nights: 2
    },
    {
        id: 6,
        name: "Dubai Downtown",
        location: "Dubai, UAE",
        price: "450",
        currency: "AED",
        image: "/assets/img/deals/hotel-06.jpg",
        rating: 4.7,
        nights: 2
    },
    {
        id: 7,
        name: "Riyadh Business Hotel",
        location: "Riyadh, Saudi",
        price: "350",
        currency: "SAR",
        image: "/assets/img/deals/hotel-07.jpg",
        rating: 4.3,
        nights: 2
    },
    {
        id: 8,
        name: "Doha Pearl Hotel",
        location: "Doha, Qatar",
        price: "280",
        currency: "QAR",
        image: "/assets/img/deals/hotel-08.jpg",
        rating: 4.5,
        nights: 2
    },
    {
        id: 9,
        name: "Kuwait City Hotel",
        location: "Kuwait City",
        price: "45",
        currency: "KWD",
        image: "/assets/img/deals/hotel-09.jpg",
        rating: 4.1,
        nights: 2
    },
    {
        id: 10,
        name: "Bahrain Bay Resort",
        location: "Manama, Bahrain",
        price: "95",
        currency: "BHD",
        image: "/assets/img/deals/hotel-10.jpg",
        rating: 4.4,
        nights: 2
    },
    {
        id: 11,
        name: "Muscat Grand",
        location: "Muscat, Oman",
        price: "65",
        currency: "OMR",
        image: "/assets/img/deals/hotel-11.jpg",
        rating: 4.3,
        nights: 2
    },
    {
        id: 12,
        name: "Jeddah Corniche",
        location: "Jeddah, Saudi",
        price: "280",
        currency: "SAR",
        image: "/assets/img/deals/hotel-12.jpg",
        rating: 4.2,
        nights: 2
    }
];

const blogPosts = [
    { 
        id: 1, 
        slug: "top-10-philippines", 
        title: "Top 10 Must-Visit Places in the Philippines", 
        category: "Destinations",
        date: "Oct 10, 2024", 
        readingTime: "5 min",
        image: "/assets/img/blog/blog-01.jpg",
        excerpt: "Discover the most beautiful islands, beaches, and cultural spots in the Philippines...",
        content: `
            <h1>Top 10 Must-Visit Places in the Philippines</h1>
            <p>The Philippines is an archipelago of over 7,000 islands, each offering unique experiences...</p>
            <h2>1. Palawan - The Last Frontier</h2>
            <p>Palawan consistently ranks among the world's best islands...</p>
            <h2>2. Boracay - Beach Paradise</h2>
            <p>Famous for its powdery white sand and vibrant nightlife...</p>
            <h3>Best Time to Visit</h3>
            <p>The dry season from November to April offers the best weather...</p>
        `
    },
    { 
        id: 2, 
        slug: "ofw-guide-dubai", 
        title: "Complete OFW Guide to Working in Dubai", 
        category: "OFW Resources",
        date: "Oct 12, 2024", 
        readingTime: "8 min",
        image: "/assets/img/blog/blog-02.jpg",
        excerpt: "Everything Overseas Filipino Workers need to know about living and working in Dubai...",
        content: `
            <h1>Complete OFW Guide to Working in Dubai</h1>
            <p>Dubai remains one of the top destinations for Filipino workers...</p>
            <h2>Visa Requirements</h2>
            <p>Understanding the different types of work visas available...</p>
            <h2>Cost of Living</h2>
            <p>A breakdown of monthly expenses for Filipino workers...</p>
            <h3>Remittance Tips</h3>
            <p>Best ways to send money back home to the Philippines...</p>
        `
    },
    { 
        id: 3, 
        slug: "budget-travel-tips", 
        title: "Budget Travel Tips for OFWs Going Home", 
        category: "Travel Tips",
        date: "Oct 15, 2024", 
        readingTime: "4 min",
        image: "/assets/img/blog/blog-03.jpg",
        excerpt: "Smart ways to save money on flights and travel expenses when visiting family...",
        content: `
            <h1>Budget Travel Tips for OFWs</h1>
            <p>Traveling home doesn't have to break the bank...</p>
            <h2>Best Booking Times</h2>
            <p>When to book flights for the best deals...</p>
        `
    },
    { 
        id: 4, 
        slug: "saudi-travel-guide", 
        title: "Travel Guide: Saudi Arabia to Philippines", 
        category: "Routes",
        date: "Oct 18, 2024", 
        readingTime: "6 min",
        image: "/assets/img/blog/blog-04.jpg",
        excerpt: "Direct and connecting flight options from major Saudi cities to the Philippines...",
        content: `
            <h1>Travel Guide: Saudi Arabia to Philippines</h1>
            <p>Multiple airlines serve this popular OFW route...</p>
            <h2>Direct Flights</h2>
            <p>Saudi Airlines and Philippine Airlines offer direct service...</p>
        `
    },
    { 
        id: 5, 
        slug: "balikbayan-box-guide", 
        title: "Balikbayan Box Shipping Guide 2024", 
        category: "OFW Resources",
        date: "Oct 22, 2024", 
        readingTime: "7 min",
        image: "/assets/img/blog/blog-05.jpg",
        excerpt: "How to pack and ship balikbayan boxes efficiently and affordably...",
        content: `
            <h1>Balikbayan Box Shipping Guide</h1>
            <p>The balikbayan box is a cherished tradition for OFWs...</p>
            <h2>What to Pack</h2>
            <p>Maximize space with these packing strategies...</p>
        `
    },
    { 
        id: 6, 
        slug: "hotel-booking-tips", 
        title: "How to Book Hotels at the Best Rates", 
        category: "Travel Tips",
        date: "Oct 25, 2024", 
        readingTime: "5 min",
        image: "/assets/img/blog/blog-06.jpg",
        excerpt: "Insider tips for getting the best hotel deals in any destination...",
        content: `
            <h1>How to Book Hotels at the Best Rates</h1>
            <p>Timing and strategy can save you hundreds on accommodations...</p>
            <h2>Best Booking Windows</h2>
            <p>Research shows the optimal time to book varies by destination...</p>
        `
    }
];

// Currency configuration
const currencies = [
    { code: "SAR", name: "Saudi Riyal", flag: "🇸🇦" },
    { code: "AED", name: "UAE Dirham", flag: "🇦🇪" },
    { code: "KWD", name: "Kuwaiti Dinar", flag: "🇰🇼" },
    { code: "QAR", name: "Qatari Riyal", flag: "🇶🇦" },
    { code: "BHD", name: "Bahraini Dinar", flag: "🇧🇭" },
    { code: "OMR", name: "Omani Rial", flag: "🇴🇲" },
    { code: "PHP", name: "Philippine Peso", flag: "🇵🇭" }
];

const countries = [
    { name: "Saudi Arabia", flag: "🇸🇦" },
    { name: "United Arab Emirates", flag: "🇦🇪" },
    { name: "Kuwait", flag: "🇰🇼" },
    { name: "Qatar", flag: "🇶🇦" },
    { name: "Bahrain", flag: "🇧🇭" },
    { name: "Oman", flag: "🇴🇲" },
    { name: "Philippines", flag: "🇵🇭" }
];
