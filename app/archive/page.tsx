import type { Metadata } from "next";
import ArchiveGallery from "./archive-gallery";

export const metadata: Metadata = {
  title: "Artfol — Archive",
  description: "A look back through the Artfol archive, year by year.",
};

export default function Archive() {
  return <ArchiveGallery />;
}
