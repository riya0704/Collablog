'use client';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type TagFilterProps = {
  tags: string[];
  selectedTag: string | null;
  setSelectedTag: (tag: string | null) => void;
};

export function TagFilter({ tags, selectedTag, setSelectedTag }: TagFilterProps) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
       <Button
        variant={!selectedTag ? 'default' : 'outline'}
        onClick={() => setSelectedTag(null)}
        className="rounded-full"
      >
        All
      </Button>
      {tags.map(tag => (
        <Button
          key={tag}
          variant={selectedTag === tag ? 'default' : 'outline'}
          onClick={() => setSelectedTag(tag)}
          className="rounded-full"
        >
          {tag}
        </Button>
      ))}
    </div>
  );
}
