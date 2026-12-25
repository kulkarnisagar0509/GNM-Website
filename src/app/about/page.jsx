import usePageMeta from "@/lib/usePageMeta";
import PageHero from "@/components/layout/PageHero";
import MentorCTA from "@/components/about/MentorCTA";
import BigPicture from "@/components/about/BigPicture";
import WhyWeStarted from "@/components/about/WhyWeStarted";
import GlobalScope from "@/components/about/GlobalScope";
import Vision from "@/components/about/Vision";
import WebinarCTA from "@/components/home/WebinarCTA";
import Newsletter from "@/components/home/Newsletter";

export default function AboutPage() {
  usePageMeta({
    title: "About Us",
    description:
      "Global Nurse Mentor exists to help internationally educated nurses go global — built by a Canada-based clinical nurse leader who has lived the journey. Honest, mentor-led guidance, not an agency.",
  });
  return (
    <>
      <PageHero
        eyebrow="Our Story"
        title="We believe every nurse deserves a"
        highlight="global career."
        intro="Global Nurse Mentor was built on one conviction: nursing talent knows no borders. We are here to help internationally educated nurses navigate the path to practice in the US and Canada — countries where NCLEX-RN and REx-PN licensure open the door to world-class nursing careers."
      />

      <MentorCTA />
      <BigPicture />
      <WhyWeStarted />
      <GlobalScope />
      <Vision />
      <WebinarCTA />
      <Newsletter />
    </>
  );
}