import { redirect } from "next/navigation";

// The archive is parked, not gone: archive-gallery.tsx is still here and this
// page just needs its body restored to bring it back.
export default function Archive() {
  redirect("/");
}
