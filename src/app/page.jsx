import usePageMeta from "@/lib/usePageMeta";
import Hero from "@/components/home/Hero";
import TrustIndicators from "@/components/home/TrustIndicators";
import Problem from "@/components/home/Problem";
import Approach from "@/components/home/Approach";
import WebinarCTA from "@/components/home/WebinarCTA";
import FlagshipProgram from "@/components/home/FlagshipProgram";
import UpcomingSessions from "@/components/home/UpcomingSessions";
import Mentor from "@/components/home/Mentor";
import FinalCTA from "@/components/home/FinalCTA";
import Newsletter from "@/components/home/Newsletter";

export default function Home() {
  usePageMeta({
    title:
      "Global Nurse Mentor | From Local To Global — NCLEX & Career Mentorship",
    description:
      "NCLEX exam guidance and nursing career mentorship from a Canada-based clinical nurse manager. Honest pathways, no empty promises.",
    absolute: true,
  });
  return (
    <>
      <Hero />
      <TrustIndicators />
      <Problem />
      <Approach />
      <WebinarCTA />
      <FlagshipProgram />
      <UpcomingSessions />
      <Mentor />
      <FinalCTA />
      <Newsletter />
    </>
  );
}