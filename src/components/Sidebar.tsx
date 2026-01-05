'use client';

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Sidebar.module.css";

interface SidebarItem {
  label: string;
  href: string;
  icon?: React.ReactNode;
}

interface SidebarProps {
  title?: string;
  items: SidebarItem[];
}

export const Sidebar: React.FC<SidebarProps> = ({
  title = "Dashboard",
  items,
}) => {
  const pathname = usePathname();
  
  return (
    <aside className={styles.sidebar}>
      <h2 className={styles.title}>{title}</h2>
      <nav className={styles.nav}>
        {items.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`${styles.navItem} ${isActive ? styles.navItemActive : ''}`}
            >
              {item.icon && <span>{item.icon}</span>}
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
};
