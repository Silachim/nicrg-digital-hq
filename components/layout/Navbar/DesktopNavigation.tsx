"use client";

import NavigationMenu from "@/components/navigation/NavigationMenu";

type DesktopNavigationProps = {
  currentPath: string;
};

export default function DesktopNavigation({
  currentPath,
}: DesktopNavigationProps) {
  return (
    <NavigationMenu currentPath={currentPath} />
  );
}