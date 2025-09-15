import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { getUserById } from '@/lib/data';
import type { User } from '@/lib/types';
import { cn } from '@/lib/utils';

type UserAvatarProps = {
  userId: string;
  className?: string;
};

export async function UserAvatar({ userId, className }: UserAvatarProps) {
  const user = await getUserById(userId);

  if (!user) {
    return null;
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
