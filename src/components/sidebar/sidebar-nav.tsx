"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  useSidebar,
} from "@/components/ui/sidebar";

export type NavChild = { href: string; label: string };
export type NavEntry = {
  href: string;
  label: string;
  icon: React.ReactNode;
  children?: NavChild[];
};

export function NavItems({
  items,
  pathname,
}: {
  items: NavEntry[];
  pathname: string | null;
}) {
  const { setOpenMobile } = useSidebar();
  const closeMobile = () => setOpenMobile(false);

  return (
    <nav aria-label="Principal">
      <SidebarGroup>
        <SidebarMenu className="gap-1">
          {items.map((item) => {
            const active =
              pathname !== null &&
              (item.href === "/"
                ? pathname === "/"
                : pathname === item.href ||
                  pathname.startsWith(`${item.href}/`));
            return (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  size="lg"
                  isActive={active}
                  aria-current={active ? "page" : undefined}
                  className="gap-3 px-3 text-[15px] data-active:bg-sidebar-primary data-active:font-semibold data-active:text-sidebar-primary-foreground"
                  render={<Link href={item.href} onClick={closeMobile} />}
                >
                  <span
                    aria-hidden="true"
                    className="flex shrink-0 opacity-70 group-data-active/menu-button:opacity-100 [&_svg]:size-5"
                  >
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </SidebarMenuButton>
                {item.children?.length ? (
                  <SidebarMenuSub>
                    {item.children.map((child) => {
                      const childActive = pathname === child.href;
                      return (
                        <SidebarMenuSubItem key={child.href}>
                          <SidebarMenuSubButton
                            isActive={childActive}
                            aria-current={childActive ? "page" : undefined}
                            className="h-9"
                            render={
                              <Link href={child.href} onClick={closeMobile} />
                            }
                          >
                            <span>{child.label}</span>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      );
                    })}
                  </SidebarMenuSub>
                ) : null}
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarGroup>
    </nav>
  );
}

export function SidebarNav({ items }: { items: NavEntry[] }) {
  const pathname = usePathname();
  return <NavItems items={items} pathname={pathname} />;
}
