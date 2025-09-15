import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import type { Post } from '@/lib/types';
import { UserAvatar } from '@/components/shared/user-avatar';
import { formatDate, getUserById } from '@/lib/data';
import { TagBadge } from './tag-badge';

type BlogPostCardProps = {
  post: Post;
};

export async function BlogPostCard({ post }: BlogPostCardProps) {
  const author = await getUserById(post.authorId);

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
            {author && <UserAvatar userId={author.id} />}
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
