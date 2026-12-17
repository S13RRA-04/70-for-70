import { redirect } from "next/navigation";

/** Retired — folded into the "Why It Matters" section of src/app/about/page.tsx. */
export default function AdvocacyPage() {
  redirect("/about#why-it-matters");
}
