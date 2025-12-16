import { cn, isSameUrl } from "@/lib/utils";
import { ChevronDown, ChevronUp, Grip, Home } from "lucide-react";
import { useState } from "react";
import { EdurasaLogoSimple } from "../logo/edurasa-logo";
import { Link, usePage } from "@inertiajs/react";
import {home, login, menu } from "@/routes";
import { type SharedData } from "@/types";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { useInitials } from "@/hooks/use-initials";
import IconMenu from "../menu/icon-menu";
import { DataMenu } from "@/data/menu";

export default function MyFooter(){
    const {props,url} =  usePage<SharedData>(); ;
    const auth = props.auth;
    const [hidden, setHidden] =  useState(false);
    const [activeLayer, setActiveLayer] = useState<'menu' | 'profile' | null>(null);
    const isOpen = activeLayer !== null;
    const getInitials = useInitials();

    function handleToggle(type: "menu" | "profile") {
        setActiveLayer(prev => (prev === type ? null : type));
    }

    return(
        <>
            <button
                onClick={() => setHidden(!hidden)}
                className={cn("fixed bottom-8 z-30 left-1/2 w-24 h-8 -translate-x-1/2 bg-sky-300 dark:bg-sky-700 text-white px-1 pt-0 rounded-t-full shadow-lg flex justify-center",
                    hidden ? "transition-transform duration-300 translate-y-12" : "transition-transform duration-300 -translate-y-4"
                )}
                aria-label="Toggle bottom navigation"
                >
                {hidden ? <ChevronUp size={26} /> : <ChevronDown size={26} />}
            </button>

            <footer
                data-slot="edurasa_footer"
                className={cn("fixed bottom-0 left-0 right-0 z-30 bg-sky-300 dark:bg-sky-700 text-center p-2 mt-8 rounded-t-2xl",
                    hidden ? "translate-y-full transition-transform duration-300" : "translate-y-0 transition-transform duration-300",
                )}
            >
                
                <div className= "flex justify-around md:justify-between items-center max-w-3xl mx-auto rounded-2xl dark:text-white">
                    <div className="border flex m-0 text-sm rounded-2xl">   
                        <Link href={home()}>
                            <EdurasaLogoSimple/>
                        </Link>
                    </div>
                    {!auth.user ? (
                        <>
                            <div className="border flex p-1 text-sm rounded-2xl">
                                <Link href={login()}>
                                    Login
                                </Link>
                            </div>
                            <div className="flex gap-1 text-sm focus-visible:ring-0">
                                <button onClick={()=>handleToggle('profile')}  aria-label="Toggle profile">
                                    <span className="self-center">Gabung</span>
                                    <span className="rounded-full w-8 h-8 align-center p-1 rotate-145 text-sm bg-neutral-200 text-black dark:bg-neutral-700 dark:text-white">
                                        yuk!
                                    </span>
                                </button>
                            </div>
                        </>
                    ):(
                        <>
                        {!isSameUrl(menu.url(),url) && (
                            <div className="border dark:border-white flex justify-center w-1/2 ms-5 items-center rounded-2xl">
                                <button onClick={()=>handleToggle('menu')} aria-label="Toggle menu">
                                    <Grip className="text-blue-600 dark:text-white h-8 w-8"/>
                                </button>
                            </div>
                        )}
                            
                            <div className="border flex p-1 text-sm rounded-2xl">
                                <button onClick={()=>handleToggle('profile')}  aria-label="Toggle profile">
                                    <Avatar className="h-8 w-8 overflow-hidden rounded-full">
                                        <AvatarImage src={auth.user.avatar} alt={auth.user.name} />
                                        <AvatarFallback className="rounded-lg bg-neutral-200 text-black dark:bg-neutral-700 dark:text-white">
                                            {getInitials(auth.user.name)}
                                        </AvatarFallback>
                                    </Avatar>
                                </button>
                            </div>
                        </>
                    )}
                    
                </div>
            </footer>
            
            <div
                className={cn("fixed w-full h-4/5 z-20 left-0 bottom-0 p-4 bg-linear-to-t from-green-400 dark:from-black",
                (activeLayer === 'menu') ? "transition-all duration-300 ease-out" : "translate-y-full transition-all duration-300 ease-in"
            )}>
                <div
                    onClick={e => e.stopPropagation()}
                    className="h-full bg-[#ACE2E1] dark:bg-[#41C9E2] p-4 rounded-t-4xl"
                >
                    <h2 className="text-lg font-bold text-black">Menu</h2>
                    <IconMenu menus={DataMenu} />
                </div>
            </div>
            <div className={cn("fixed w-full h-2/5 z-20 left-0 bottom-0 bg-linear-to-t from-green-400 dark:from-black",
                (activeLayer === 'profile') ? "transition-all duration-300 translate-y-0 ease-out" : "translate-y-full transition-all duration-300 ease-in"
            )}>
                <div onClick={e => e.stopPropagation()} className="text-white p-4 bg-foreground h-full mx-1">
                    
                </div>
            </div> 

            <div
                onClick={() => setActiveLayer(null)}
                className={cn(
                    "fixed inset-0 bg-black/40 transition-opacity duration-300 z-10",
                    isOpen
                        ? "opacity-100 pointer-events-auto"
                        : "opacity-0 pointer-events-none"
                )}
            />

        </>
    )
}