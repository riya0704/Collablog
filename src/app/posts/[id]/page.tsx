import { getPostById, getUserById, formatDate } from '@/lib/data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { UserAvatar } from '@/components/shared/user-avatar';
import { TagBadge } from '@/components/blog/tag-badge';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Edit, Trash2 } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

type PostPageProps = {
  params: {
    id: string;
  };
};

// Mocked logged-in user ID for controlling edit/delete access
const MOCKED_LOGGED_IN_USER_ID = '1';

export default async function PostPage({ params }: PostPageProps) {
  const post = await getPostById(params.id);

  if (!post) {
    notFound();
  }

  const author = await getUserById(post.authorId);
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
              <UserAvatar userId={author.id} className="h-12 w-12" />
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
            <Button variant="destructive">
              <Trash2 className="mr-2 h-4 w-4" />
              Delete
            </Button>
          </div>
        )}
      </footer>
    </article>
  );
}
