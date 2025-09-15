import { Badge } from '@/components/ui/badge';

type TagBadgeProps = {
  tag: string;
};

export function TagBadge({ tag }: TagBadgeProps) {
  return (
    <Badge variant="secondary" className="font-normal">{tag}</Badge>
  );
}
