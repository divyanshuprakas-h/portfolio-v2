import { profile } from "@/data/profile";
import ContactDoodle from "@/components/Artwork/ContactDoodle";
import SocialLinksGrid from "./SocialLinksGrid";
import ContactForm from "./ContactForm";

export default function ContactView() {
  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h1 className="text-[36px] font-semibold tracking-[-0.03em] text-[#0D0D0D] sm:text-[44px]">
            Say hello.
          </h1>
          <p className="mt-1.5 text-[15.5px] text-[#555555]">
            Internships, AI systems &amp; robotics collabs.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <ContactDoodle />
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#DCDCDC] bg-white px-4 py-2 text-[13px] text-[#111111]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0D0D0D]" />
            {profile.responseNote}
          </span>
        </div>
      </header>

      <SocialLinksGrid />
      <ContactForm />
    </div>
  );
}
