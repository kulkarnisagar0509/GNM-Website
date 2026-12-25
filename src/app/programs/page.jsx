import usePageMeta from "@/lib/usePageMeta";
import PageHero from "@/components/layout/PageHero";
import ModalButton from "@/components/ui/ModalButton";
import ProgramStats from "@/components/programs/ProgramStats";
import WhoIsThisFor from "@/components/programs/WhoIsThisFor";
import FlagshipProgramDetail from "@/components/programs/FlagshipProgramDetail";
import FAQ from "@/components/programs/FAQ";

export default function ProgramsPage() {
  usePageMeta({
    title: "Programs",
    description:
      "A 3-month, mentor-led NCLEX and global career cohort for internationally educated nurses. Live classes, 1-on-1 mentorship, and honest, structured guidance.",
  });
  return (
    <>
      <PageHero
        eyebrow="Flagship Program"
        title="Our Programs"
        intro="Expert-led courses designed to take you from a nursing graduate to a global healthcare professional."
      >
        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <ModalButton
            modal="reserve"
            source="programs-hero"
            cta="Reserve Your Spot"
            variant="gold"
            size="lg"
            iconRight="ArrowRight"
          >
            Reserve Your Spot
          </ModalButton>
        </div>
      </PageHero>

      <ProgramStats />
      <WhoIsThisFor />
      <FlagshipProgramDetail />
      <FAQ />
    </>
  );
}