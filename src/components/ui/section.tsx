import { cn } from "@/lib/utils";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  as?: React.ElementType;
  variant?: "default" | "muted" | "dark" | "gold";
}

const variantStyles: Record<NonNullable<SectionProps["variant"]>, string> = {
  default: "bg-background text-foreground",
  muted: "bg-muted text-foreground",
  dark: "bg-[#080c15] text-[#f1f5f9]",
  gold: "bg-[#c9a96e] text-[#080c15]",
};

export function Section({
  className,
  children,
  as: Component = "section",
  variant = "default",
  ...props
}: SectionProps) {
  return (
    <Component
      className={cn(
        "py-24 md:py-32",
        variantStyles[variant],
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
