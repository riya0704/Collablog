import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import type { User } from '@/lib/types';
import { cn } from '@/lib/utils';

type UserAvatarProps = {
  user: User | null;
  className?: string;
};

export function UserAvatar({ user, className }: UserAvatarProps) {
  if (!user) {
    // You might want to render a placeholder or nothing
    return (
       <Avatar className={cn(className)}>
        <AvatarFallback>?</AvatarFallback>
      </Avatar>
    );
  }

  const fallback = user.name
    .split(' ')
    .map(n => n[0])
    .join('');

  return (
    <Avatar className={cn(className)}>
      <AvatarImage src={user.avatarUrl} alt={user.name} />
      <AvatarFallback>{fallback}</AvatarFallback>
    </Avatar>
  );
}
