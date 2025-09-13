import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";

interface NavLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
}

export function NavLink({ href, children, className }: NavLinkProps) {
  const location = useLocation();
  const isActive = location.pathname === href;

  return (
    <Link
      to={href}
      className={cn(
        "text-muted-foreground hover:text-foreground transition-colors duration-200 font-medium",
        isActive && "text-foreground",
        className
      )}
    >
      {children}
    </Link>
  );
}