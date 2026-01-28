"use client";

import { useAuth } from "@/context/AuthContext";
import { AdminPanel, AuthForms } from "@/app/components/admin";

export default function AdminPage() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <AuthForms />;
  }

  return <AdminPanel />;
}
