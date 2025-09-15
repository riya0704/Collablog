export type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  bio: string;
};

export type Post = {
  id: string;
  title: string;
  content: string;
  imageUrl: string;
  imageHint: string;
  tags: string[];
  authorId: string;
  createdAt: string; // ISO 8601 format
};
