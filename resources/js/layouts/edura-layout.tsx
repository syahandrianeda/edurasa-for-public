import MyFooter from "@/components/header_floating/my-footer";
import MyHeader from "@/components/header_floating/my-header";
import MyNav, { MyNavItem } from "@/components/header_floating/my-nav";
import MyWrapperNav from "@/components/header_floating/my-wrapper-nav";
import EdurasaLogo from "@/components/logo/edurasa-logo";
import IconProfile from "@/components/profile/icon-profile";
import { useIsMobile } from "@/hooks/use-mobile";
import { type NavItem } from "@/types";
import { Link } from "@inertiajs/react";
import { PropsWithChildren } from "react";

export default function EduraLayout({ children, navItems }: PropsWithChildren<{navItems: NavItem[]}> ) {
    
    const isMobile = useIsMobile();
    if(isMobile){
            return (
            <>
                <main className="pt-14 bg-edurasa dark:bg-edurasa-dark bg-fixed bg-no-repeat bg-cover min-h-screen flex flex-col">
                    {children}
                </main>
                <MyFooter />

            </>
        );
    }
    return (
        <>
            <MyHeader>
                <MyWrapperNav>
                    <EdurasaLogo />
                    <MyNav>
                        <MyNavItem>
                            {navItems.map((item)=>(
                                <Link 
                                    key={item.title}    
                                    href={item.href}>
                                    <span className={ item.isActive ? "text-blue-600 font-medium rounded-lg":"text-gray-700 hover:text-blue-600 rounded-lg"}>
                                        {item.title}
                                    </span>
                                    </Link>
                                    ))  
                                }
                        </MyNavItem>
                        <IconProfile/>
                    </MyNav>
                </MyWrapperNav>
            </MyHeader>
            <main className="pt-14 bg-edurasa bg-fixed bg-no-repeat bg-cover  min-h-screen">
                {children}
            </main>
        </>
    );
}