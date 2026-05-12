export type User = {
  id: string;
  name: string;
  email: string;
  avatar: string;
  following: number;
  followers: number;
  bio: string;
  interests: string[];
};

export type Event = {
  id: string;
  title: string;
  category: string;
  categoryColor: string;
  date: string;
  dateShort: string;
  time: string;
  location: string;
  image: string;
  price: number;
  organizer: { name: string; avatar: string };
  attendees: string[];
  attendeeCount: number;
  about: string;
  mapX: number;
  mapY: number;
};

export type Category = {
  id: string;
  name: string;
  color: string;
  icon: string;
};

export const CURRENT_USER: User = {
  id: '0',
  name: 'Alex Johnson',
  email: 'alex@example.com',
  avatar: 'https://i.pravatar.cc/150?img=12',
  following: 234,
  followers: 1200,
  bio: 'Event enthusiast and music lover. Always looking for the next great experience.',
  interests: ['Games Online', 'Concert', 'Music', 'Art', 'Movie', 'Others'],
};

export const MOCK_USERS: User[] = [
  {
    id: '1',
    name: 'Sarah Williams',
    email: 'sarah@example.com',
    avatar: 'https://i.pravatar.cc/150?img=5',
    following: 189,
    followers: 890,
    bio: 'Art lover and foodie. Exploring the creative scene one event at a time.',
    interests: ['Art', 'Food', 'Music'],
  },
  {
    id: '2',
    name: 'Michael Brown',
    email: 'michael@example.com',
    avatar: 'https://i.pravatar.cc/150?img=8',
    following: 412,
    followers: 2300,
    bio: 'Sports fanatic and fitness enthusiast. Always moving forward.',
    interests: ['Sport', 'Games Online', 'Tech'],
  },
  {
    id: '3',
    name: 'Emma Davis',
    email: 'emma@example.com',
    avatar: 'https://i.pravatar.cc/150?img=9',
    following: 302,
    followers: 1500,
    bio: 'Music is my life. Concert photographer and part-time DJ.',
    interests: ['Music', 'Concert', 'Art'],
  },
  {
    id: '4',
    name: 'James Wilson',
    email: 'james@example.com',
    avatar: 'https://i.pravatar.cc/150?img=11',
    following: 78,
    followers: 450,
    bio: 'Tech entrepreneur and hackathon organizer.',
    interests: ['Tech', 'Games Online'],
  },
  {
    id: '5',
    name: 'Olivia Martinez',
    email: 'olivia@example.com',
    avatar: 'https://i.pravatar.cc/150?img=15',
    following: 567,
    followers: 3200,
    bio: 'Food blogger and restaurant reviewer. Eating my way around the world.',
    interests: ['Food', 'Art', 'Music'],
  },
];

export const CATEGORIES: Category[] = [
  { id: '1', name: 'Sport', color: '#FF7B54', icon: 'football-outline' },
  { id: '2', name: 'Music', color: '#8B5FEF', icon: 'musical-notes-outline' },
  { id: '3', name: 'Food', color: '#2DD4BF', icon: 'restaurant-outline' },
  { id: '4', name: 'Art', color: '#F59E0B', icon: 'color-palette-outline' },
  { id: '5', name: 'Tech', color: '#3B82F6', icon: 'laptop-outline' },
];

export const MOCK_EVENTS: Event[] = [
  {
    id: '1',
    title: 'International Band Music Festival',
    category: 'Music',
    categoryColor: '#8B5FEF',
    date: 'Sat, Apr 28 • 5:00 PM',
    dateShort: 'SAT\n28',
    time: '5:00 PM – 10:00 PM',
    location: 'Astana Arena, Kazakhstan',
    image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=600&q=80',
    price: 120,
    organizer: { name: 'EventHub Inc', avatar: 'https://i.pravatar.cc/50?img=20' },
    attendees: [
      'https://i.pravatar.cc/40?img=1',
      'https://i.pravatar.cc/40?img=2',
      'https://i.pravatar.cc/40?img=3',
    ],
    attendeeCount: 20,
    about:
      'Join us for an incredible international music festival featuring bands from around the world. Experience amazing performances, great food stalls, art installations, and unforgettable memories with thousands of music lovers.',
    mapX: 45,
    mapY: 35,
  },
  {
    id: '2',
    title: 'Astana City Marathon 2024',
    category: 'Sport',
    categoryColor: '#FF7B54',
    date: 'Sun, May 5 • 7:00 AM',
    dateShort: 'SUN\n05',
    time: '7:00 AM – 2:00 PM',
    location: 'Nurzhol Boulevard, Astana',
    image: 'https://images.unsplash.com/photo-1571008887538-b36bb32f4571?w=600&q=80',
    price: 35,
    organizer: { name: 'Sport Events KZ', avatar: 'https://i.pravatar.cc/50?img=21' },
    attendees: [
      'https://i.pravatar.cc/40?img=4',
      'https://i.pravatar.cc/40?img=5',
      'https://i.pravatar.cc/40?img=6',
    ],
    attendeeCount: 45,
    about:
      "The annual Astana City Marathon is back! Whether you're a seasoned runner or a first-timer, this event welcomes all levels. Run through the beautiful streets of Astana and cross the finish line to a cheering crowd.",
    mapX: 62,
    mapY: 52,
  },
  {
    id: '3',
    title: 'Street Food Festival Weekend',
    category: 'Food',
    categoryColor: '#2DD4BF',
    date: 'Fri, May 10 • 12:00 PM',
    dateShort: 'FRI\n10',
    time: '12:00 PM – 8:00 PM',
    location: 'Central Park, Astana',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&q=80',
    price: 0,
    organizer: { name: 'Food Lovers KZ', avatar: 'https://i.pravatar.cc/50?img=22' },
    attendees: [
      'https://i.pravatar.cc/40?img=7',
      'https://i.pravatar.cc/40?img=8',
      'https://i.pravatar.cc/40?img=9',
    ],
    attendeeCount: 30,
    about:
      'A two-day celebration of street food from around the world. Sample delicious cuisines from over 50 food vendors, watch live cooking demonstrations, and enjoy great entertainment.',
    mapX: 28,
    mapY: 62,
  },
  {
    id: '4',
    title: 'Modern Art Exhibition 2024',
    category: 'Art',
    categoryColor: '#F59E0B',
    date: 'Thu, May 15 • 10:00 AM',
    dateShort: 'THU\n15',
    time: '10:00 AM – 6:00 PM',
    location: 'National Museum, Astana',
    image: 'https://images.unsplash.com/photo-1531913223931-b0d3198229ee?w=600&q=80',
    price: 25,
    organizer: { name: 'Arts Council KZ', avatar: 'https://i.pravatar.cc/50?img=23' },
    attendees: [
      'https://i.pravatar.cc/40?img=10',
      'https://i.pravatar.cc/40?img=11',
      'https://i.pravatar.cc/40?img=12',
    ],
    attendeeCount: 15,
    about:
      'Explore the forefront of contemporary art with works from both local and international artists. This exhibition features paintings, sculptures, digital art, and interactive installations.',
    mapX: 72,
    mapY: 38,
  },
  {
    id: '5',
    title: 'Tech Conference & Hackathon',
    category: 'Tech',
    categoryColor: '#3B82F6',
    date: 'Sat, May 18 • 9:00 AM',
    dateShort: 'SAT\n18',
    time: '9:00 AM – 8:00 PM',
    location: 'Expo Center, Astana',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80',
    price: 50,
    organizer: { name: 'TechHub KZ', avatar: 'https://i.pravatar.cc/50?img=24' },
    attendees: [
      'https://i.pravatar.cc/40?img=13',
      'https://i.pravatar.cc/40?img=14',
      'https://i.pravatar.cc/40?img=15',
    ],
    attendeeCount: 60,
    about:
      "Join hundreds of developers, designers, and entrepreneurs for a day of talks, workshops, and a hackathon with amazing prizes. Network with industry leaders and learn the latest in tech innovation.",
    mapX: 55,
    mapY: 22,
  },
  {
    id: '6',
    title: 'Jazz Night at the Plaza',
    category: 'Music',
    categoryColor: '#8B5FEF',
    date: 'Fri, May 24 • 8:00 PM',
    dateShort: 'FRI\n24',
    time: '8:00 PM – 11:00 PM',
    location: 'Congress Hall, Astana',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&q=80',
    price: 80,
    organizer: { name: 'Jazz Society KZ', avatar: 'https://i.pravatar.cc/50?img=25' },
    attendees: [
      'https://i.pravatar.cc/40?img=16',
      'https://i.pravatar.cc/40?img=17',
      'https://i.pravatar.cc/40?img=18',
    ],
    attendeeCount: 25,
    about:
      "An elegant evening of live jazz music featuring Kazakhstan's finest jazz musicians alongside international guest performers. Dress code: smart casual. Cocktails and light bites available.",
    mapX: 38,
    mapY: 72,
  },
];

export const MOCK_NOTIFICATIONS = [
  {
    id: '1',
    type: 'invite' as const,
    user: { name: 'Sarah Williams', avatar: 'https://i.pravatar.cc/60?img=5' },
    message: 'invited you to International Band Music Festival',
    time: '2 hours ago',
    hasActions: true,
    eventId: '1',
  },
  {
    id: '2',
    type: 'follow' as const,
    user: { name: 'Michael Brown', avatar: 'https://i.pravatar.cc/60?img=8' },
    message: 'started following you',
    time: '5 hours ago',
    hasActions: false,
  },
  {
    id: '3',
    type: 'info' as const,
    user: { name: 'EventHub', avatar: 'https://i.pravatar.cc/60?img=20' },
    message: 'Your ticket for Street Food Festival has been confirmed!',
    time: '1 day ago',
    hasActions: false,
  },
  {
    id: '4',
    type: 'invite' as const,
    user: { name: 'Emma Davis', avatar: 'https://i.pravatar.cc/60?img=9' },
    message: 'invited you to Jazz Night at the Plaza',
    time: '2 days ago',
    hasActions: true,
    eventId: '6',
  },
  {
    id: '5',
    type: 'info' as const,
    user: { name: 'Sport Events KZ', avatar: 'https://i.pravatar.cc/60?img=21' },
    message: 'Astana City Marathon registration closes in 3 days!',
    time: '3 days ago',
    hasActions: false,
  },
];

export const MOCK_REVIEWS = [
  {
    id: '1',
    user: { name: 'Alex Johnson', avatar: 'https://i.pravatar.cc/50?img=12' },
    rating: 5,
    comment: 'Amazing event! Well organized and so much fun. Will definitely attend again.',
    date: 'April 20, 2024',
  },
  {
    id: '2',
    user: { name: 'Michael Brown', avatar: 'https://i.pravatar.cc/50?img=8' },
    rating: 4,
    comment: 'Great experience overall. The lineup was fantastic and the venue was perfect.',
    date: 'April 18, 2024',
  },
  {
    id: '3',
    user: { name: 'Emma Davis', avatar: 'https://i.pravatar.cc/50?img=9' },
    rating: 5,
    comment: "One of the best events I've attended. Highly recommend to everyone!",
    date: 'April 15, 2024',
  },
];
