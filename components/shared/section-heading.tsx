import { cn } from "@/lib/utils";

interface SectionHeadingProps {
    title: string;
    subtitle?: string;
    center?: boolean;
    className?: string;
}

export default function SectionHeading({
    title,
    subtitle,
    center = true,
    className,
}: SectionHeadingProps) {
    return (
        <div
            className={cn(
                "mb-12",
                center ? "text-center" : "text-left",
                className
            )}
        >
            {subtitle && (
                <span className="block text-primary font-bold text-sm uppercase tracking-wider mb-2">
                    {subtitle}
                </span>
            )}
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-text-light dark:text-text-dark">
                {title}
            </h2>
            <div
                className={cn(
                    "h-1 w-20 bg-primary mt-4 rounded-full",
                    center ? "mx-auto" : ""
                )}
            />
        </div>
    );
}
