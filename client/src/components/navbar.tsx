import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ThemeToggle } from "@/components/theme-toggle";
import { useAuth, getRoleBadgeColor, getRoleLabel } from "@/lib/auth";
import { LogOut, Pill } from "lucide-react";

export function Navbar() {
  const [, setLocation] = useLocation();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    setLocation("/");
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-md bg-primary/10 flex items-center justify-center">
            <Pill className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h1 className="text-xl font-bold">Medi</h1>
            <p className="text-xs text-muted-foreground">Pharmacy Management</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {user && (
            <Badge
              className={`${getRoleBadgeColor(user.role as any)} text-xs font-semibold uppercase`}
              data-testid="badge-user-role"
            >
              {getRoleLabel(user.role as any)}
            </Badge>
          )}
          <ThemeToggle />
          {user && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLogout}
              data-testid="button-logout"
            >
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
