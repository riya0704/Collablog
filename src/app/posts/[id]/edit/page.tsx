import { getPostById } from '@/lib/data';
import { notFound } from 'next/navigation';
import { PostEditor } from '@/components/blog/post-editor';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

type EditPostPageProps = {
  params: {
    id: string;
  };
};

export default async function EditPostPage({ params }: EditPostPageProps) {
  const post = await getPostById(params.id);

  if (!post) {
    notFound();
  }

  return (
    <div className="container max-w-4xl mx-auto px-4 py-8 md:py-12">
      <div className="mb-8">
        <Link href={`/posts/${params.id}`} className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to post
        </Link>
      </div>
      <h1 className="font-headline text-4xl font-bold mb-8">Edit Post</h1>
      <PostEditor post={post} />
    </div>
  );
}
