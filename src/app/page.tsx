'use client';

import { useState, useMemo, useEffect } from 'react';
import { BlogPostCard, BlogPostCardSkeleton } from '@/components/blog/blog-post-card';
import { TagFilter } from '@/components/blog/tag-filter';
import { getPosts, getTags, getUsers } from '@/lib/data';
import type { Post, User } from '@/lib/types';

export default function Home() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [tags, setTags] = useState<string[]>([]);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [postsData, tagsData, usersData] = await Promise.all([getPosts(), getTags(), getUsers()]);
        setPosts(postsData);
        setTags(tagsData);
        setUsers(usersData);
      } catch (error) {
        console.error("Failed to fetch data", error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const postsWithAuthors = useMemo(() => {
    return posts.map(post => {
      const author = users.find(user => user.id === post.authorId);
      return { ...post, author };
    });
  }, [posts, users]);

  const filteredPosts = useMemo(() => {
    if (!selectedTag) {
      return postsWithAuthors;
    }
    return postsWithAuthors.filter(post => post.tags.includes(selectedTag));
  }, [postsWithAuthors, selectedTag]);

  return (
    <div className="container mx-auto px-4 py-8">
      <header className="text-center mb-12">
        <h1 className="text-4xl md:text-6xl font-headline font-bold mb-4 tracking-tight">Welcome to Collablog</h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">Discover stories, thinking, and expertise from writers on any topic.</p>
      </header>
      
      <div className="mb-10">
        <TagFilter tags={tags} selectedTag={selectedTag} setSelectedTag={setSelectedTag} />
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Array.from({ length: 6 }).map((_, i) => (
            <BlogPostCardSkeleton key={i} />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map(post => (
            <BlogPostCard key={post.id} post={post} author={post.author} />
          ))}
        </div>
      )}
    </div>
  );
}
