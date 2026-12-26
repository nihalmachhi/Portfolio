import { redirect } from "next/navigation";

export const metadata = { title: "Books · Nihal Machhi", description: "Bookshelf coming soon." };

export default function BooksPage() { redirect("/manga"); }
