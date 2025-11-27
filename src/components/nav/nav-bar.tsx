import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { Bell, Menu } from "lucide-react";

export function NavBar() {
  return (
    <nav className="w-full border-b bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60 sticky top-0 z-50">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Menu className="h-6 w-6 text-gray-600 md:hidden" />
        <div className="flex items-center gap-2">
          <div className="h-7 w-7 rounded-md bg-blue-600"></div>
          <Link
            href="/"
            className="font-bold text-xl tracking-tight text-gray-900"
          >
            Online Learning
          </Link>
        </div>
        <nav className="hidden md:flex items-center gap-8 text-gray-700">
          <a className="hover:text-black" href="#">
            Dashboard
          </a>
          <a className="hover:text-black" href="#">
            Courses
          </a>
          <a className="hover:text-black" href="#">
            Messages
          </a>
          <a className="hover:text-black" href="#">
            Resources
          </a>
        </nav>

        <div className="flex items-center gap-4">
          <Bell className="h-5 w-5 text-gray-600" />
          <NavigationMenu>
            <NavigationMenuList className="flex items-center gap-2">
              <NavigationMenuItem>
                <Button asChild variant="outline">
                  <Link href="/signin">Sign In</Link>
                </Button>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Button asChild>
                  <Link href="/signup">Sign Up</Link>
                </Button>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>
      </div>
    </nav>
  );
}
