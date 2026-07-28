"use client";

import MobileMenu from "@/components/navigation/MobileMenu";

type MobileNavigationProps = {
  open: boolean;
  onClose: () => void;
};

export default function MobileNavigation({
  open,
  onClose,
}: MobileNavigationProps) {
  return (
    <MobileMenu
      open={open}
      onClose={onClose}
    />
  );
}