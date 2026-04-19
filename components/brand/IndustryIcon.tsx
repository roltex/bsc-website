"use client";

import {
  Building2,
  Calculator,
  Factory,
  HardHat,
  Landmark,
  PackageSearch,
  Truck,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";

const icons: LucideIcon[] = [
  Factory,
  Calculator,
  Wallet,
  Landmark,
  PackageSearch,
  HardHat,
  Truck,
  Building2,
  Users,
];

export function IndustryIcon({ index }: { index: number }) {
  const Icon = icons[index % icons.length] ?? Factory;
  return <Icon className="h-5 w-5" aria-hidden />;
}
