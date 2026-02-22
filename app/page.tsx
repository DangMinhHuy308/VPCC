import { redirect } from "next/navigation";

export default function RootPage() {
  redirect("/dashboard/main_dashboard");
}
