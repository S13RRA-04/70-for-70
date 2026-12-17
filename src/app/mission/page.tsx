import { permanentRedirect } from "next/navigation";

/** Merged into /about (src/app/about/page.tsx), which now carries the mission page's content and anchors. */
export default function MissionPage() {
  permanentRedirect("/about");
}
