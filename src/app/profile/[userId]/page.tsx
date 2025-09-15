import { getUserById, getPostsByAuthor } from '@/lib/data';
import { notFound } from 'next/navigation';
import { UserAvatar } from '@/components/shared/user-avatar';
import { BlogPostCard } from '@/components/blog/blog-post-card';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

type ProfilePageProps = {
  params: {
    userId: string;
  };
};

export default async function ProfilePage({ params }: ProfilePageProps) {
  const user = await getUserById(params.userId);

  if (!user) {
    notFound();
  }

  const userPosts = await getPostsByAuthor(user.id);

  return (
    <div className="container max-w-5xl mx-auto px-4 py-8 md:py-12">
       <div className="mb-8">
        <Link href="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to all posts
        </Link>
      </div>

      <header className="flex flex-col sm:flex-row items-center gap-6 sm:gap-8 mb-12">
        <UserAvatar user={user} className="h-24 w-24 sm:h-32 sm:w-32 text-4xl" />
        <div className="text-center sm:text-left">
          <h1 className="font-headline text-4xl sm:text-5xl font-bold tracking-tight">{user.name}</h1>
          <p className="mt-2 text-lg text-muted-foreground max-w-xl">{user.bio}</p>
        </div>
      </header>

      <Separator />

      <section className="mt-12">
        <h2 className="font-headline text-3xl font-bold mb-8">
          Posts by {user.name.split(' ')[0]}
        </h2>
        {userPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {userPosts.map(post => (
              <BlogPostCard key={post.id} post={post} author={user} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 border-2 border-dashed rounded-lg">
            <h3 className="text-xl font-medium">No posts yet</h3>
            <p className="text-muted-foreground mt-2">This author hasn't published any posts.</p>
          </div>
        )}
      </section>
    </div>
  );
}
