import { redirect } from "next/navigation";

// Catch-all: everything that isn't a real route lands on the announcement page.
// Filesystem routes (/, /manifest.webmanifest, the icons) still win over this,
// so only unknown paths get here. Temporary (307) rather than permanent — these
// paths may come back.
export default function CatchAll() {
  redirect("/");
}
