import Profile from "@/components/about/Profile";
import WorkJourney from "@/components/about/WorkJourney";
import Hackathons from "@/components/about/Hackathons";
import Bookshelf from "@/components/about/Bookshelf";
import Certificate from "@/components/about/Certificate";
import FooterClock from "@/components/FooterClock";

export const metadata = { title: "About · Nihal Machhi", description: "About Nihal Machhi." };

export default function AboutPage() {
  return <main className="mx-auto w-full max-w-[520px] px-5 pb-8 text-[16px] leading-[26px] text-[#24272d]"><Profile /><WorkJourney /><Hackathons /><Bookshelf /><Certificate /><FooterClock /></main>;
}
