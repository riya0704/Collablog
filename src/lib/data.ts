import type { User, Post } from './types';
import { format } from 'date-fns';

let MOCKED_USERS: User[] = [
  {
    id: '1',
    name: 'Elena Rodriguez',
    email: 'elena@example.com',
    avatarUrl: 'https://picsum.photos/seed/user1/100/100',
    bio: 'Travel blogger and photographer, sharing stories from around the globe. Fuelled by coffee and curiosity.',
  },
  {
    id: '2',
    name: 'Marcus Chen',
    email: 'marcus@example.com',
    avatarUrl: 'https://picsum.photos/seed/user2/100/100',
    bio: 'Software developer and tech enthusiast. I write about the latest in AI, web development, and open-source.',
  },
  {
    id: '3',
    name: 'Aisha Khan',
    email: 'aisha@example.com',
    avatarUrl: 'https://picsum.photos/seed/user3/100/100',
    bio: 'Culinary artist and food scientist. Exploring the intersection of taste, tradition, and technology.',
  },
];

let MOCKED_POSTS: Post[] = [
  {
    id: '1',
    title: 'The Future of Web Development with AI',
    content: 'The integration of Artificial Intelligence into web development is no longer a futuristic concept but a present-day reality. From automated code generation to intelligent testing and personalized user experiences, AI is revolutionizing how we build for the web. This post explores the latest tools and techniques that are empowering developers to create more sophisticated, efficient, and user-centric applications. We will delve into AI-powered IDE extensions, review services that generate UI from text prompts, and discuss the ethical implications of AI in our field.',
    imageUrl: 'https://picsum.photos/seed/tech-post-1/800/600',
    imageHint: 'abstract technology',
    tags: ['Tech', 'AI', 'Web Development'],
    authorId: '2',
    createdAt: '2024-05-10T14:48:00.000Z',
  },
  {
    id: '2',
    title: 'A Culinary Journey Through Northern Italy',
    content: "Northern Italy's cuisine is as diverse as its landscape, from the Alpine peaks to the Adriatic coast. This journey is a celebration of regional flavors, starting with risotto in Milan, moving to the balsamic traditions of Modena, and finishing with fresh seafood in Venice. We'll share recipes, stories from local chefs, and tips for food lovers planning their own gastronomic adventure. Prepare to indulge in a world of rich sauces, delicate pastas, and exquisite wines.",
    imageUrl: 'https://picsum.photos/seed/food-post-1/800/600',
    imageHint: 'italian food',
    tags: ['Food', 'Travel', 'Italy'],
    authorId: '3',
    createdAt: '2024-05-12T09:20:00.000Z',
  },
  {
    id: '3',
    title: 'Hidden Gems: Uncovering the Secrets of Kyoto',
    content: "Beyond the golden temples and bustling markets, Kyoto holds a world of tranquil gardens, ancient shrines, and artisanal workshops. This guide is for the traveler looking to escape the crowds and discover the city's soul. We will wander through serene bamboo forests, participate in a traditional tea ceremony, and meet craftsmen who have honed their skills over generations. Join us to experience a side of Kyoto that few tourists ever see.",
    imageUrl: 'https://picsum.photos/seed/travel-post-1/800/600',
    imageHint: 'japanese temple',
    tags: ['Travel', 'Japan', 'Culture'],
    authorId: '1',
    createdAt: '2024-05-15T18:05:00.000Z',
  },
  {
    id: '4',
    title: 'Mastering React Hooks: A Deep Dive',
    content: 'React Hooks have fundamentally changed how we write components. This deep dive goes beyond `useState` and `useEffect`, exploring advanced hooks like `useReducer` for complex state management, `useCallback` and `useMemo` for performance optimization, and how to create your own custom hooks. With practical examples and performance benchmarks, this post aims to equip you with the knowledge to write cleaner, more efficient, and more scalable React applications.',
    imageUrl: 'https://picsum.photos/seed/tech-post-2/800/600',
    imageHint: 'code screen',
    tags: ['Tech', 'Web Development', 'React'],
    authorId: '2',
    createdAt: '2024-05-18T11:00:00.000Z',
  },
  {
    id: '5',
    title: 'The Art and Science of Sourdough',
    content: "Baking sourdough is a beautiful blend of art and science. It's a patient process that rewards with a delicious, crusty loaf. This post demystifies the sourdough starter, explains the role of fermentation, and provides a step-by-step guide to baking your first loaf. From hydration levels to stretch-and-fold techniques, we cover everything a beginner needs to know to get started on their sourdough journey. We also include a troubleshooting guide for common baking issues.",
    imageUrl: 'https://picsum.photos/seed/food-post-2/800/600',
    imageHint: 'sourdough bread',
    tags: ['Food', 'Baking', 'DIY'],
    authorId: '3',
    createdAt: '2024-05-20T16:30:00.000Z',
  },
  {
    id: '6',
    title: 'Solo Travel in Southeast Asia: A Guide',
    content: "Embarking on a solo journey through Southeast Asia is an unforgettable experience. This guide provides practical advice on everything from budgeting and packing to navigating local transport and staying safe. We'll highlight must-visit destinations for solo travelers, including the vibrant streets of Hanoi, the tranquil beaches of Thailand, and the ancient temples of Cambodia. Discover the freedom and personal growth that comes with exploring this incredible region on your own.",
    imageUrl: 'https://picsum.photos/seed/travel-post-2/800/600',
    imageHint: 'asian landscape',
    tags: ['Travel', 'Solo Travel', 'Asia'],
    authorId: '1',
    createdAt: '2024-05-22T13:45:00.000Z',
  }
];

// Simulate API latency
const FAKE_LATENCY = 500;

export const getPosts = async (): Promise<Post[]> => {
  return new Promise(resolve => {
    setTimeout(() => resolve([...MOCKED_POSTS].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())), FAKE_LATENCY);
  });
};

export const getPostById = async (id: string): Promise<Post | undefined> => {
  return new Promise(resolve => {
    setTimeout(() => resolve(MOCKED_POSTS.find(p => p.id === id)), FAKE_LATENCY);
  });
};

export const getUsers = async (): Promise<User[]> => {
  return new Promise(resolve => {
    setTimeout(() => resolve(MOCKED_USERS), FAKE_LATENCY);
  });
};

export const getUserById = async (id: string): Promise<User | undefined> => {
   return new Promise(resolve => {
    setTimeout(() => resolve(MOCKED_USERS.find(u => u.id === id)), FAKE_LATENCY);
  });
};

export const getPostsByAuthor = async (authorId: string): Promise<Post[]> => {
  return new Promise(resolve => {
    setTimeout(() => resolve(MOCKED_POSTS.filter(p => p.authorId === authorId).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())), FAKE_LATENCY);
  });
};

export const getTags = async (): Promise<string[]> => {
  return new Promise(resolve => {
    const allTags = MOCKED_POSTS.flatMap(post => post.tags);
    const uniqueTags = [...new Set(allTags)].sort();
    setTimeout(() => resolve(uniqueTags), FAKE_LATENCY);
  });
}

export const formatDate = (dateString: string) => {
  return format(new Date(dateString), "MMMM d, yyyy");
}

// Mocked logged-in user ID
const MOCKED_LOGGED_IN_USER_ID = '1';

type PostFormData = Omit<Post, 'id' | 'authorId' | 'createdAt' | 'imageHint'> & { tags: string };

export const createPost = async (data: PostFormData): Promise<Post> => {
    return new Promise(resolve => {
        const newPost: Post = {
            id: String(Date.now()),
            authorId: MOCKED_LOGGED_IN_USER_ID,
            createdAt: new Date().toISOString(),
            title: data.title,
            content: data.content,
            imageUrl: data.imageUrl || `https://picsum.photos/seed/post-${Date.now()}/800/600`,
            imageHint: "random image",
            tags: data.tags.split(',').map(tag => tag.trim()),
        };
        MOCKED_POSTS.unshift(newPost);
        setTimeout(() => resolve(newPost), FAKE_LATENCY);
    });
};

export const updatePost = async (id: string, data: PostFormData): Promise<Post | undefined> => {
    return new Promise(resolve => {
        const postIndex = MOCKED_POSTS.findIndex(p => p.id === id);
        if (postIndex === -1) {
            setTimeout(() => resolve(undefined), FAKE_LATENCY);
            return;
        }

        const updatedPost: Post = {
            ...MOCKED_POSTS[postIndex],
            title: data.title,
            content: data.content,
            imageUrl: data.imageUrl || MOCKED_POSTS[postIndex].imageUrl,
            tags: data.tags.split(',').map(tag => tag.trim()),
        };

        MOCKED_POSTS[postIndex] = updatedPost;
        setTimeout(() => resolve(updatedPost), FAKE_LATENCY);
    });
};

export const deletePost = async (id: string): Promise<boolean> => {
    return new Promise(resolve => {
        const postIndex = MOCKED_POSTS.findIndex(p => p.id === id);
        if (postIndex > -1) {
            MOCKED_POSTS.splice(postIndex, 1);
            setTimeout(() => resolve(true), FAKE_LATENCY);
        } else {
            setTimeout(() => resolve(false), FAKE_LATENCY);
        }
    });
};