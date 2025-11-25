import Link from "next/link";
import { LucideIcon } from "lucide-react";

interface EmptyStateProps {
    icon: LucideIcon;
    title: string;
    description: string;
    action?: {
        label: string;
        href: string;
    };
}

export default function EmptyState({
    icon: Icon,
    title,
    description,
    action,
}: EmptyStateProps) {
    return (
        <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
            <div className="w-24 h-24 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center mb-6">
                <Icon className="w-12 h-12 text-gray-400 dark:text-gray-600" />
            </div>

            <h3 className="text-xl font-bold text-text-light dark:text-text-dark mb-2">
                {title}
            </h3>

            <p className="text-text-light/60 dark:text-text-dark/60 max-w-md mb-6">
                {description}
            </p>

            {action && (
                <Link
                    href={action.href}
                    className="inline-flex items-center justify-center px-6 py-3 bg-primary text-white rounded-lg font-bold hover:bg-primary/90 transition-colors shadow-md hover:shadow-lg"
                >
                    {action.label}
                </Link>
            )}
        </div>
    );
}
