import MyHeader from "@/components/header_floating/my-header";
import MyNav, { MyNavItem } from "@/components/header_floating/my-nav";
import MyWrapperNav from "@/components/header_floating/my-wrapper-nav";
import EdurasaLogo from "@/components/logo/edurasa-logo";
import IconProfile from "@/components/profile/icon-profile";
import { useIsMobile } from "@/hooks/use-mobile";
import { type NavItem } from "@/types";
import { Link } from "@inertiajs/react";
import { PropsWithChildren } from "react";

export default function HomeLayout({ children, navItems }: PropsWithChildren<{navItems: NavItem[]}> ) {
    
    const isMobile = useIsMobile();
    if(isMobile){
        return <>{children}</>;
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
            <main className="mt-14">
                {children}
            </main>
        </>
    );
}