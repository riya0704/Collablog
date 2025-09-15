'use client';

import Link from 'next/link';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { UserAvatar } from "@/components/shared/user-avatar";
import { getUserById } from '@/lib/data';
import type { User } from '@/lib/types';
import { useEffect, useState } from 'react';
import { LogIn, LogOut, PlusCircle, User as UserIcon } from 'lucide-react';
import { useRouter } from 'next/navigation';

// Mocked logged-in user ID. In a real app, this would come from an auth context.
const MOCKED_LOGGED_IN_USER_ID = '1';

export function Header() {
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  useEffect(() => {
    async function fetchUser() {
      if (MOCKED_LOGGED_IN_USER_ID) {
        const user = await getUserById(MOCKED_LOGGED_IN_USER_ID);
        setCurrentUser(user || null);
      }
    }
    fetchUser();
  }, []);
  
  const handleLogout = () => {
    // In a real app, you'd clear auth tokens here.
    // For this mock app, we'll just redirect to login.
    router.push('/login');
  };


  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 flex h-16 items-center">
        <Link href="/" className="mr-8 flex items-center">
          <span className="font-headline text-2xl font-bold tracking-tight">Collablog</span>
        </Link>
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
          <Link href="/" className="transition-colors hover:text-primary">
            Home
          </Link>
          <Link href="/posts/new" className="transition-colors hover:text-primary">
            New Post
          </Link>
        </nav>
        <div className="flex flex-1 items-center justify-end space-x-4">
          {currentUser ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-9 w-9 rounded-full">
                  <UserAvatar user={currentUser} />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">{currentUser.name}</p>
                    <p className="text-xs leading-none text-muted-foreground">{currentUser.email}</p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href={`/profile/${currentUser.id}`}>
                    <UserIcon className="mr-2 h-4 w-4" />
                    <span>Profile</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                   <Link href="/posts/new">
                    <PlusCircle className="mr-2 h-4 w-4" />
                    <span>New Post</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <nav className="space-x-2">
               <Button asChild variant="ghost">
                 <Link href="/login">Log In</Link>
              </Button>
              <Button asChild>
                <Link href="/signup">Sign Up</Link>
              </Button>
            </nav>
          )}
        </div>
      </div>
    </header>
  );
}
