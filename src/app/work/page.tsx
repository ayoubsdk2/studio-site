import PageIntro from "@/components/PageIntro";
import WorkGallery from "@/components/WorkGallery";
import FinalCta from "@/components/FinalCta";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta("Work", "Concept advertising projects across perfume, food and beverage, watches, automotive, beauty and fashion.", "/work");

export default function Work() {
  return (
    <>
      <PageIntro title="Work">
        Speculative concepts that show how we light, frame and pace a product. None of these were commissioned by a client.
      </PageIntro>
      <h2 className="sr-only">Projects</h2>
      <WorkGallery />
      <FinalCta />
    </>
  );
}
