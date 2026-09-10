import React from "react";
import { useTestimonies } from "../context/TestimonyContext";
import AdminDashboard from "./AdminDashboard";
import AdminLogin from "./AdminLogin";

export default function Admin() {
  const { isAdmin, adminUser } = useTestimonies();

  if (isAdmin && adminUser) {
    return <AdminDashboard />;
  }

  return <AdminLogin />;
}
