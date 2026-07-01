import { Banknote, Box, Tags, House } from "lucide-react";

export const adminMenu = [
  { to: "/admin", icon: House, label: "Dashboard" },
  { to: "/admin/produk", icon: Box, label: "Product" }, 
  { to: "/admin/kategori", icon: Tags, label: "Category" }, 
  { to: "/admin/transaction", icon: Banknote, label: "Transaction" }

];

export type IMenu = typeof adminMenu[0];