import type { Metadata } from "next";
import { AccountScreen } from "@/components/account/AccountScreen";

export const metadata: Metadata = {
  title: "My account & bookings",
  description:
    "Sign in or create your WTM Travels & Tours account to manage flight, tour, visa and package bookings.",
};

export default function AccountPage() {
  return <AccountScreen />;
}
