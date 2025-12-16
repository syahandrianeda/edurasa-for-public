import { cn } from "@/lib/utils";

export default function MyFloatingTop({className,...props}:React.ComponentProps<'div'>) {
    return (
        <div
            data-slot="edurasa_floating_top" 
            className={cn("shadow-lg hidden md:block p-1 select-none bg-sky-300",
                className
                )
            }
            {...props}
            />
    );
}