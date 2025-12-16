import {
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuSub,
    DropdownMenuSubContent,
    DropdownMenuSubTrigger,
} from '@/components/ui/dropdown-menu';
import { UserInfo } from '@/components/user-info';
import { useMobileNavigation } from '@/hooks/use-mobile-navigation';
import { home, logout, menu } from '@/routes';
import { edit } from '@/routes/profile';
import { type User } from '@/types';
import { Link, router } from '@inertiajs/react';
import { Grid, Home, LogOut, Settings, Sidebar, SunMoon } from 'lucide-react';
import AppearanceToggleTab from './appearance-tabs';
import { isSameUrl } from '@/lib/utils';
// import { currentRoute } from "@/wayfinder";

interface UserMenuContentProps {
    user: User;
    url:string
}

export function UserMenuContent({ user, url }: UserMenuContentProps) {
    const cleanup = useMobileNavigation();

    const handleLogout = () => {
        cleanup();
        router.flushAll();
    };

    // console.log('current url in user menu content =\"'+ url+'"\n',isSameUrl(url,'dashboard'));

    return (
        <>
        <DropdownMenuLabel className="p-0 font-normal">
                <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                    <UserInfo user={user} showEmail={true} />
                </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
                <DropdownMenuSub>
                    <DropdownMenuSubTrigger className='relative flex items-center gap-2 rounded-sm px-2 py-1.5 outline-hidden'>
                            <SunMoon className="h-4 w-4"/>
                            <span className="ml-1.5 text-sm">Mode</span>
                        </DropdownMenuSubTrigger>
                    <DropdownMenuSubContent>
                        <DropdownMenuItem asChild>
                            <AppearanceToggleTab className='flex-col'/>

                        </DropdownMenuItem>

                    </DropdownMenuSubContent>
                </DropdownMenuSub>

            <DropdownMenuSeparator />
            </DropdownMenuGroup>
            <DropdownMenuGroup>
                <DropdownMenuItem asChild>
                    <Link className="block w-full" href={edit()} as="button" prefetch onClick={cleanup}>
                        <Settings className="mr-2" />
                        Profile
                    </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>

                    {isSameUrl(url,menu.url())?(
                        <Link className="block w-full" href={home()} as="button" prefetch onClick={cleanup}>
                            <Home className="mr-2" />
                            Beranda
                        </Link>
                    ):(

                        <Link className="block w-full" href={menu()} as="button" prefetch onClick={cleanup}>
                            <Grid className="mr-2" />
                            Menu
                        </Link>
                    )}
                </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
                <Link className="block w-full" method="post" href={logout()} as="button" onClick={handleLogout}>
                    <LogOut className="mr-2" />
                    Log out
                </Link>
            </DropdownMenuItem>
            {/* <DropdownMenuLabel className="p-0 font-normal">
                <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                    <UserInfo user={user} showEmail={true} />
                </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
                <DropdownMenuItem asChild>
                    <Link
                        className="block w-full"
                        href={edit()}
                        as="button"
                        prefetch
                        onClick={cleanup}
                    >
                        <Settings className="mr-2" />
                        Settings
                    </Link>
                </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
                <Link
                    className="block w-full"
                    href={logout()}
                    as="button"
                    onClick={handleLogout}
                    data-test="logout-button"
                >
                    <LogOut className="mr-2" />
                    Log out
                </Link>
            </DropdownMenuItem> */}
        </>
    );
}
