"use client";

import Link from "next/link";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { mainMenu } from "@/lib/site";

export default function NavigationMenuBar() {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        {mainMenu.map(({ title, href, items }) => (
          <NavigationMenuItem key={title}>
            {items ? (
              <>
                <NavigationMenuTrigger>{title}</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="w-64">
                    {items.map((item) => (
                      <li key={item.title}>
                        <NavigationMenuLink
                          className="px-3 py-2.5 text-base text-charcoal hover:bg-linen-light hover:text-brand focus:bg-linen-light"
                          render={<Link href={item.href}>{item.title}</Link>}
                        />
                      </li>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </>
            ) : (
              <NavigationMenuLink
                className={navigationMenuTriggerStyle()}
                render={<Link href={href}>{title}</Link>}
              />
            )}
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>
    </NavigationMenu>
  );
}
