// Mock data for Gold Crest Business Hotel

export const hotelInfo = {
  name: "Gold Crest Business Hotel",
  tagline: "Your Premium Business Stay in Navi Mumbai",
  description: "This unpretentious hotel in a commercial district is 2 km from Airoli railway station, 9 km from Talao Pali Lake and 8 km from Kopineshwar Temple.",
  address: "Plot No. 36, Mulund - Airoli Rd, opposite Axis Bank, Sector 5, Airoli, Navi Mumbai, Maharashtra 400701",
  phone: "077770 83914",
  email: "info@goldcresthotel.com",
  checkIn: "12:00 PM",
  checkOut: "11:00 AM",
  priceFrom: 1580,
  coordinates: {
    lat: 19.1582,
    lng: 72.9961
  },
  socialMedia: {
    facebook: "#",
    instagram: "#",
    twitter: "#"
  }
};

export const heroImages = [
  {
    url: "https://images.unsplash.com/photo-1597171149529-7a8f69abe77b",
    alt: "Gold Crest Business Hotel Exterior"
  }
];

export const rooms = [
  {
    id: 1,
    name: "Deluxe Room",
    description: "Spacious room with modern amenities, perfect for business travelers",
    price: 1580,
    image: "https://images.unsplash.com/photo-1629140727571-9b5c6f6267b4",
    amenities: ["Free Wi-Fi", "Air Conditioning", "LED TV", "Room Service", "Work Desk", "Tea/Coffee Maker"],
    size: "250 sq ft",
    bedType: "Queen Bed",
    maxGuests: 2
  },
  {
    id: 2,
    name: "Executive Room",
    description: "Premium room with elegant interiors and enhanced comfort",
    price: 2180,
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32",
    amenities: ["Free Wi-Fi", "Air Conditioning", "Smart TV", "Mini Bar", "Room Service", "Premium Bedding"],
    size: "300 sq ft",
    bedType: "King Bed",
    maxGuests: 2
  },
  {
    id: 3,
    name: "Standard Room",
    description: "Comfortable and affordable room with essential amenities",
    price: 1380,
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304",
    amenities: ["Free Wi-Fi", "Air Conditioning", "LED TV", "Room Service", "Complimentary Breakfast"],
    size: "200 sq ft",
    bedType: "Double Bed",
    maxGuests: 2
  }
];

export const amenities = {
  popular: [
    { name: "Free Parking", icon: "Car" },
    { name: "Free Breakfast", icon: "Coffee" },
    { name: "Free Wi-Fi", icon: "Wifi" },
    { name: "Air Conditioning", icon: "Wind" }
  ],
  services: [
    { name: "24-hour Front Desk", icon: "Clock" },
    { name: "Full-service Laundry", icon: "Shirt" },
    { name: "Room Service", icon: "ConciergeBell" },
    { name: "Daily Housekeeping", icon: "Home" }
  ],
  foodAndDrink: [
    { name: "Restaurant", icon: "UtensilsCrossed" },
    { name: "Breakfast Buffet", icon: "Coffee" }
  ],
  policies: [
    { name: "No Pets", icon: "Ban", allowed: false },
    { name: "Child-friendly", icon: "Baby", allowed: true },
    { name: "No Pool", icon: "Ban", allowed: false },
    { name: "No Spa", icon: "Ban", allowed: false },
    { name: "No Fitness Centre", icon: "Ban", allowed: false }
  ]
};

export const gallery = [
  {
    id: 1,
    url: "https://images.unsplash.com/photo-1625244724120-1fd1d34d00f6",
    category: "Lobby",
    alt: "Elegant Hotel Lobby"
  },
  {
    id: 2,
    url: "https://images.unsplash.com/photo-1621293954908-907159247fc8",
    category: "Lobby",
    alt: "Modern Lobby Area"
  },
  {
    id: 3,
    url: "https://images.unsplash.com/photo-1629140727571-9b5c6f6267b4",
    category: "Rooms",
    alt: "Deluxe Room"
  },
  {
    id: 4,
    url: "https://images.unsplash.com/photo-1611892440504-42a792e24d32",
    category: "Rooms",
    alt: "Executive Room"
  },
  {
    id: 5,
    url: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304",
    category: "Rooms",
    alt: "Standard Room"
  },
  {
    id: 6,
    url: "https://images.unsplash.com/photo-1546034746-25df3092cc5d",
    category: "Restaurant",
    alt: "Hotel Restaurant"
  }
];

export const restaurant = {
  title: "In-House Restaurant",
  description: "Experience delicious cuisine at our in-house restaurant. We offer a variety of dishes from local and international cuisines.",
  breakfast: {
    title: "Complimentary Breakfast Buffet",
    description: "Start your day with our delicious breakfast buffet featuring a variety of hot and cold options.",
    timing: "6:30 AM - 10:30 AM",
    included: true
  },
  roomService: {
    available: true,
    timing: "24/7"
  },
  image: "https://images.unsplash.com/photo-1546034746-25df3092cc5d"
};

export const testimonials = [
  {
    id: 1,
    name: "Rajesh Kumar",
    rating: 5,
    comment: "Excellent service and very clean rooms. Perfect for business travelers. The location is convenient and staff is very helpful.",
    date: "2024-12-10",
    verified: true
  },
  {
    id: 2,
    name: "Priya Sharma",
    rating: 4,
    comment: "Good value for money. Comfortable stay with all basic amenities. Breakfast was delicious and the room was spacious.",
    date: "2024-11-28",
    verified: true
  },
  {
    id: 3,
    name: "Amit Patel",
    rating: 5,
    comment: "Great location near Airoli station. Staff was courteous and the rooms were well-maintained. Highly recommended!",
    date: "2024-11-15",
    verified: true
  }
];

export const nearbyAttractions = [
  {
    name: "Airoli Railway Station",
    distance: "2 km",
    type: "Transport"
  },
  {
    name: "Talao Pali Lake",
    distance: "9 km",
    type: "Nature"
  },
  {
    name: "Kopineshwar Temple",
    distance: "8 km",
    type: "Religious"
  },
  {
    name: "Inorbit Mall",
    distance: "5 km",
    type: "Shopping"
  }
];

export const specialOffers = [
  {
    id: 1,
    title: "Business Traveler Special",
    description: "Get 15% off on stays of 3 nights or more",
    discount: "15%",
    code: "BUSINESS15",
    validUntil: "2025-03-31"
  },
  {
    id: 2,
    title: "Weekend Getaway",
    description: "Book Friday to Sunday and save 20%",
    discount: "20%",
    code: "WEEKEND20",
    validUntil: "2025-02-28"
  }
];
