import { type NavItem} from "@/types";
import MyFloatingTop from "./my-floating-top";
import MyHeader from "./my-header";
import MyNav, { MyNavItem } from "./my-nav";
import { Link } from "@inertiajs/react";
import MyWrapperNav from "./my-wrapper-nav";
import EdurasaLogo from "../logo/edurasa-logo";
import IconProfile from "../profile/icon-profile";

export default function DesktopFloating({navItems}: {navItems: NavItem[];}){
    return (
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
    );
}