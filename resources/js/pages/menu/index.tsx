import IconMenu from "@/components/menu/icon-menu";
import { DataMenu } from "@/data/menu";
import EduraLayout from "@/layouts/edura-layout";
import { Head } from "@inertiajs/react";

const navItems = [
    { title: "Tapel 2025/2026 Semester 1", href: "/", isActive: true },
];
export default function MenuPage() {
    return (
        <EduraLayout navItems={navItems}>
            <Head title="Menu" />
            <div className="flex items-baseline backdrop-blur-lg shadow-lg inset-14 ring-0 border-0 outline-0 pt-2 justify-center max-w-5xl my-0 md:my-2 mx-auto md:h-[calc(100vh-5rem)] rounded-4xl">
                <IconMenu menus={DataMenu} />
            </div>
        </EduraLayout>

    );
}