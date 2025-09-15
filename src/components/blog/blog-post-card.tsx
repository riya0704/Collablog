import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import type { Post, User } from '@/lib/types';
import { UserAvatar } from '@/components/shared/user-avatar';
import { formatDate } from '@/lib/data';
import { TagBadge } from './tag-badge';
import { Skeleton } from '../ui/skeleton';

type BlogPostCardProps = {
  post: Post;
  author: User | undefined;
};

export function BlogPostCard({ post, author }: BlogPostCardProps) {
  return (
    <Link href={`/posts/${post.id}`} className="group">
      <Card className="h-full flex flex-col overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
        <CardHeader className="p-0">
          <div className="aspect-[4/3] relative">
            <Image
              src={post.imageUrl}
              alt={post.title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              data-ai-hint={post.imageHint}
            />
          </div>
        </CardHeader>
        <CardContent className="flex-grow p-6">
          <CardTitle className="font-headline text-xl md:text-2xl leading-tight mb-4 group-hover:text-primary transition-colors">
            {post.title}
          </CardTitle>
          <div className="flex items-center space-x-3 text-sm text-muted-foreground mb-4">
            {author && <UserAvatar user={author} />}
            <div className="flex flex-col">
              <span className="font-medium text-foreground">{author?.name}</span>
              <span>{formatDate(post.createdAt)}</span>
            </div>
          </div>
        </CardContent>
        <CardFooter className="p-6 pt-0">
          <div className="flex flex-wrap gap-2">
            {post.tags.map(tag => (
              <TagBadge key={tag} tag={tag} />
            ))}
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}


export function BlogPostCardSkeleton() {
  return (
    <div className="flex flex-col space-y-3">
      <Skeleton className="h-[225px] w-full rounded-xl" />
      <div className="space-y-2">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
      </div>
    </div>
  )
}
