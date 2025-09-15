'use client';

import { getPostById, getUserById, formatDate, deletePost } from '@/lib/data';
import { notFound, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { UserAvatar } from '@/components/shared/user-avatar';
import { TagBadge } from '@/components/blog/tag-badge';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Edit, Trash2, Loader2 } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { useEffect, useState } from 'react';
import type { Post, User } from '@/lib/types';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { useToast } from '@/hooks/use-toast';

type PostPageProps = {
  params: {
    id: string;
  };
};

const MOCKED_LOGGED_IN_USER_ID = '1';

export default function PostPage({ params }: PostPageProps) {
  const router = useRouter();
  const { toast } = useToast();
  const [post, setPost] = useState<Post | null>(null);
  const [author, setAuthor] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    async function fetchData() {
      try {
        const postData = await getPostById(params.id);
        if (!postData) {
          notFound();
          return;
        }
        setPost(postData);

        const authorData = await getUserById(postData.authorId);
        setAuthor(authorData || null);
      } catch (error) {
        console.error("Failed to fetch post data", error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [params.id]);

  const handleDelete = async () => {
    if (!post) return;
    setIsDeleting(true);
    try {
      await deletePost(post.id);
      toast({
        title: "Post deleted",
        description: "Your post has been successfully deleted.",
      });
      router.push('/');
      router.refresh();
    } catch (error) {
      console.error("Failed to delete post", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to delete post. Please try again.",
      });
      setIsDeleting(false);
    }
  };

  if (loading) {
    return <div className="container max-w-4xl mx-auto px-4 py-8 md:py-12"><Loader2 className="mx-auto h-8 w-8 animate-spin" /></div>;
  }

  if (!post) {
    return notFound();
  }
  
  const isAuthor = post.authorId === MOCKED_LOGGED_IN_USER_ID;

  return (
    <article className="container max-w-4xl mx-auto px-4 py-8 md:py-12">
      <div className="mb-8">
        <Link href="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to all posts
        </Link>
      </div>
      <header className="mb-8">
        <h1 className="font-headline text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tighter mb-4">
          {post.title}
        </h1>
        <div className="flex items-center space-x-4 text-muted-foreground">
          {author && (
            <Link href={`/profile/${author.id}`} className="flex items-center space-x-3 group">
              <UserAvatar user={author} className="h-12 w-12" />
              <div>
                <p className="font-semibold text-foreground group-hover:text-primary transition-colors">{author.name}</p>
                <p className="text-sm">{formatDate(post.createdAt)}</p>
              </div>
            </Link>
          )}
        </div>
      </header>

      <div className="relative aspect-[16/9] w-full rounded-lg overflow-hidden mb-8 shadow-lg">
        <Image
          src={post.imageUrl}
          alt={post.title}
          fill
          className="object-cover"
          data-ai-hint={post.imageHint}
          priority
        />
      </div>

      <div className="prose prose-lg dark:prose-invert max-w-none mx-auto text-foreground/90 font-body">
        {post.content.split('\n\n').map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
      
      <Separator className="my-8" />

      <footer className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="flex flex-wrap gap-2">
          {post.tags.map(tag => (
            <TagBadge key={tag} tag={tag} />
          ))}
        </div>
        {isAuthor && (
          <div className="flex items-center space-x-2">
            <Button asChild variant="outline">
              <Link href={`/posts/${post.id}/edit`}>
                <Edit className="mr-2 h-4 w-4" />
                Edit
              </Link>
            </Button>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="destructive" disabled={isDeleting}>
                  {isDeleting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Trash2 className="mr-2 h-4 w-4" />}
                  Delete
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This action cannot be undone. This will permanently delete your post.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={handleDelete} disabled={isDeleting}>
                    {isDeleting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                    Continue
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        )}
      </footer>
    </article>
  );
}
