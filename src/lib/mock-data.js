export function generateMockData() {
  const daysAgo = (days) =>
    new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString();

  const users = [
    {
      id: "user-1",
      name: "Alex Johnson",
      email: "alex@example.com",
      title: "Product Designer",
      bio: "Passionate about creating intuitive user experiences.",
      avatar: "👨‍💼",
    },
    {
      id: "user-2",
      name: "Sarah Chen",
      email: "sarah@example.com",
      title: "Full Stack Developer",
      bio: "Building scalable web applications with modern tech.",
      avatar: "👩‍💻",
    },
    {
      id: "user-3",
      name: "Mike Rodriguez",
      email: "mike@example.com",
      title: "Marketing Manager",
      bio: "Data-driven marketing strategies and growth.",
      avatar: "👨‍💼",
    },
    {
      id: "user-4",
      name: "Emma Wilson",
      email: "emma@example.com",
      title: "Product Manager",
      bio: "Focused on building products users love.",
      avatar: "👩‍💼",
    },
    {
      id: "user-5",
      name: "David Park",
      email: "david@example.com",
      title: "Data Scientist",
      bio: "Machine learning and AI enthusiast.",
      avatar: "👨‍💻",
    },
    {
      id: "user-6",
      name: "Lisa Anderson",
      email: "lisa@example.com",
      title: "UX Researcher",
      bio: "Understanding user needs through research.",
      avatar: "👩‍💼",
    },
    {
      id: "user-7",
      name: "James Turner",
      email: "james@example.com",
      title: "Backend Engineer",
      bio: "Building robust APIs and databases.",
      avatar: "👨‍💻",
    },
    {
      id: "user-8",
      name: "Maria Garcia",
      email: "maria@example.com",
      title: "DevOps Engineer",
      bio: "Infrastructure and deployment specialist.",
      avatar: "👩‍💻",
    },
  ];

  return {
    currentUserId: "user-1",
    users,

    connections: [
      {
        id: "conn-1",
        userId: "user-1",
        connectedUserId: "user-2",
        status: "accepted",
        createdAt: daysAgo(30),
      },
      {
        id: "conn-2",
        userId: "user-1",
        connectedUserId: "user-3",
        status: "accepted",
        createdAt: daysAgo(20),
      },
      {
        id: "conn-3",
        userId: "user-1",
        connectedUserId: "user-4",
        status: "pending",
        createdAt: daysAgo(2),
      },
      {
        id: "conn-4",
        userId: "user-5",
        connectedUserId: "user-1",
        status: "pending",
        createdAt: daysAgo(1),
      },
    ],

    follows: [
      {
        id: "follow-1",
        followerId: "user-1",
        followingId: "user-2",
        createdAt: daysAgo(25),
      },
      {
        id: "follow-2",
        followerId: "user-1",
        followingId: "user-5",
        createdAt: daysAgo(15),
      },
      {
        id: "follow-3",
        followerId: "user-1",
        followingId: "user-6",
        createdAt: daysAgo(10),
      },
      {
        id: "follow-4",
        followerId: "user-3",
        followingId: "user-1",
        createdAt: daysAgo(28),
      },
      {
        id: "follow-5",
        followerId: "user-2",
        followingId: "user-1",
        createdAt: daysAgo(30),
      },
    ],

    favorites: [
      {
        id: "fav-1",
        userId: "user-1",
        favoriteUserId: "user-2",
        createdAt: daysAgo(20),
      },
      {
        id: "fav-2",
        userId: "user-1",
        favoriteUserId: "user-5",
        createdAt: daysAgo(10),
      },
    ],

    subscriptions: [
      {
        id: "sub-1",
        subscriberId: "user-1",
        subscribingToId: "user-2",
        createdAt: daysAgo(18),
      },
      {
        id: "sub-2",
        subscriberId: "user-1",
        subscribingToId: "user-7",
        createdAt: daysAgo(12),
      },
    ],

    groups: [
      {
        id: "group-1",
        name: "Product Team",
        description: "Discussing product strategy and updates",
        createdBy: "user-1",
        members: ["user-1", "user-2", "user-3", "user-4"],
        createdAt: daysAgo(60),
      },
      {
        id: "group-2",
        name: "Tech Enthusiasts",
        description: "Sharing tech tips and latest innovations",
        createdBy: "user-5",
        members: ["user-5", "user-2", "user-7", "user-1"],
        createdAt: daysAgo(45),
      },
    ],
  };
}
