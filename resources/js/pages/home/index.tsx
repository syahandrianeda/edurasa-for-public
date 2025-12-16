import DesktopFloating from "@/components/header_floating/desktop_floating"
import MyFooter from "@/components/header_floating/my-footer";
import EduraLayout from "@/layouts/edura-layout";
import { Head, usePage } from "@inertiajs/react"

const navItems = [
    { title: "Beranda", href: "/", isActive: true },
    { title: "Tentang", href: "/about", isActive: false },
    { title: "Kontak", href: "/contact", isActive: false },
];

export default function index(){
    
    
    return (
        <>
        <EduraLayout navItems={navItems}>
            <Head title="Beranda">
                <meta name="description" content="Edurasa Public, sebuah platform MBS Sekolah dari SDN Ratujaya 1" />
            </Head>

            <div className="border p-2">Hello Beranda</div>

        </EduraLayout>
        
        </>
    )
}