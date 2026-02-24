import { redirect } from "next/navigation";

export default function HomePage() {
  // Редирект на страницу логина
  redirect("/login");
}