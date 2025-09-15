'use client';

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { Post } from "@/lib/types";
import { Card, CardContent } from "../ui/card";
import { Lightbulb, Loader2, Sparkles } from "lucide-react";
import { useState } from "react";
import { getBlogImprovementSuggestions } from "@/ai/flows/blog-improvement-suggestions";
import { getContentSuggestions } from "@/ai/flows/content-suggestions";
import { useToast } from "@/hooks/use-toast";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { createPost, updatePost } from "@/lib/data";
import { useRouter } from "next/navigation";

const formSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters.").max(100),
  content: z.string().min(50, "Content must be at least 50 characters."),
  tags: z.string().min(1, "Please add at least one tag."),
  imageUrl: z.string().url("Please enter a valid image URL.").optional().or(z.literal('')),
});

type PostEditorProps = {
  post?: Post;
};

export function PostEditor({ post }: PostEditorProps) {
  const { toast } = useToast();
  const router = useRouter();
  const [isSaving, setIsSaving] = useState(false);
  const [isImproving, setIsImproving] = useState(false);
  const [isSuggesting, setIsSuggesting] = useState(false);
  const [suggestions, setSuggestions] = useState<string>("");
  const [isSuggestionModalOpen, setIsSuggestionModalOpen] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: post?.title || "",
      content: post?.content || "",
      tags: post?.tags.join(", ") || "",
      imageUrl: post?.imageUrl || "",
    },
  });

  const { watch } = form;
  const currentContent = watch("content");
  const currentTags = watch("tags");

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSaving(true);
    try {
      if (post) {
        const updatedPost = await updatePost(post.id, values);
        toast({
          title: "Post updated!",
          description: "Your post has been successfully saved.",
        });
        if (updatedPost) {
          router.push(`/posts/${updatedPost.id}`);
        } else {
           router.push('/');
        }
      } else {
        const newPost = await createPost(values);
        toast({
          title: "Post created!",
          description: "Your post has been successfully published.",
        });
        router.push(`/posts/${newPost.id}`);
      }
      router.refresh();
    } catch (error) {
      console.error("Failed to save post", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to save the post. Please try again.",
      });
    } finally {
      setIsSaving(false);
    }
  }
  
  const handleImproveDraft = async () => {
    if (currentContent.length < 50) {
      toast({ variant: "destructive", title: "Content too short", description: "Please write at least 50 characters to get suggestions." });
      return;
    }
    setIsImproving(true);
    try {
      const result = await getBlogImprovementSuggestions({ blogPostDraft: currentContent });
      setSuggestions(result.suggestions);
      setIsSuggestionModalOpen(true);
    } catch (error) {
      console.error(error);
      toast({ variant: "destructive", title: "Error", description: "Could not get suggestions." });
    } finally {
      setIsImproving(false);
    }
  };

  const handleGetContentIdeas = async () => {
    const tagsArray = currentTags.split(',').map(tag => tag.trim()).filter(Boolean);
    if (tagsArray.length === 0) {
      toast({ variant: "destructive", title: "No tags", description: "Please add at least one tag to get content ideas." });
      return;
    }
    setIsSuggesting(true);
    try {
      const result = await getContentSuggestions({ tags: tagsArray });
      setSuggestions(result.suggestions.join('\n\n- '));
      setIsSuggestionModalOpen(true);
    } catch (error) {
      console.error(error);
      toast({ variant: "destructive", title: "Error", description: "Could not get content ideas." });
    } finally {
      setIsSuggesting(false);
    }
  };

  return (
    <>
      <Card>
        <CardContent className="p-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-lg">Title</FormLabel>
                    <FormControl>
                      <Input placeholder="The Future of AI" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="content"
                render={({ field }) => (
                  <FormItem>
                    <div className="flex items-center justify-between">
                      <FormLabel className="text-lg">Content</FormLabel>
                      <Button type="button" size="sm" variant="outline" onClick={handleImproveDraft} disabled={isImproving}>
                        {isImproving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                        Improve Draft
                      </Button>
                    </div>
                    <FormControl>
                      <Textarea
                        placeholder="Tell your story..."
                        className="min-h-[300px] resize-y"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="tags"
                render={({ field }) => (
                  <FormItem>
                    <div className="flex items-center justify-between">
                      <FormLabel className="text-lg">Tags</FormLabel>
                       <Button type="button" size="sm" variant="outline" onClick={handleGetContentIdeas} disabled={isSuggesting}>
                        {isSuggesting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Lightbulb className="mr-2 h-4 w-4" />}
                        Content Ideas
                      </Button>
                    </div>
                    <FormControl>
                      <Input placeholder="e.g., Tech, AI, Startups" {...field} />
                    </FormControl>
                    <FormDescription>
                      Comma-separated tags.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="imageUrl"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-lg">Cover Image URL</FormLabel>
                    <FormControl>
                      <Input placeholder="https://example.com/image.jpg" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit" size="lg" disabled={isSaving}>
                {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {post ? "Save Changes" : "Publish Post"}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      <Dialog open={isSuggestionModalOpen} onOpenChange={setIsSuggestionModalOpen}>
        <DialogContent className="sm:max-w-[625px]">
          <DialogHeader>
            <DialogTitle className="font-headline text-2xl">AI Suggestions</DialogTitle>
            <DialogDescription>
              Here are some AI-powered suggestions to enhance your post.
            </DialogDescription>
          </DialogHeader>
          <div className="prose prose-sm dark:prose-invert max-w-none max-h-[60vh] overflow-y-auto rounded-md border p-4">
             {suggestions.split('\n').map((line, index) => (
              <p key={index}>{line.replace(/^- /, '• ')}</p>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
