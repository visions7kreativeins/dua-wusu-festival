import galleryData from "@/data/gallery.json";
import MasonryGallery from "@/components/MasonryGallery";

export const metadata = { title: "Gallery | Best of the West Festival 2025" };

export default function GalleryPage() {
  const gallery = galleryData.images;
  return (
    <main className="pt-24 max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-6">Rich Western Region Achievements</h1>
      <MasonryGallery images={gallery} />
    </main>
  );
}
