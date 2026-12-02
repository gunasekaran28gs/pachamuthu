import { MapPin, Phone, Mail } from "lucide-react";
import { site } from "@/lib/site";

const details = [
  { icon: MapPin, label: "Our Address", text: site.address },
  { icon: Phone, label: "Admissions", text: site.phone, href: site.phoneHref },
  {
    icon: Mail,
    label: "Email",
    text: site.admissionsEmail,
    href: `mailto:${site.admissionsEmail}`,
  },
];

export default function ContactHome() {
  return (
    <section id="contact" className="bg-white py-12 md:py-16">
      <div className="mx-auto max-w-[1500px] px-4 sm:px-6 lg:px-8">
        <h2 className="section-title text-center">Get in Touch with Us</h2>
        <div className="mt-8 grid grid-cols-1 gap-6 md:mt-10 lg:grid-cols-2 lg:gap-8">
          <div className="flex flex-col justify-center divide-y divide-charcoal/15 bg-linen-light px-4 py-4 sm:px-10">
            {details.map(({ icon: Icon, label, text, href }) => (
              <div key={label} className="flex gap-4 py-6 sm:gap-5">
                <Icon aria-hidden="true" className="mt-0.5 size-6 shrink-0 text-gold" strokeWidth={1.6} />
                <div className="min-w-0">
                  <h3 className="text-lg text-burgundy">{label}</h3>
                  {href ? (
                    <a href={href} className="mt-1 block wrap-anywhere text-[17px] hover:text-brand hover:underline">
                      {text}
                    </a>
                  ) : (
                    <p className="mt-1 text-[17px]">{text}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
          <iframe
            title="Map to Pachamuthu College, Dharmapuri"
            src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d7800.2169070725695!2d78.16598282547434!3d12.173018999999998!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bac16255def8017%3A0xace1e0de2f7d4c7!2sPachamuthu%20College%20of%20Arts%20%26%20Science%20for%20Women!5e0!3m2!1sen!2sin!4v1791083827536!5m2!1sen!2sin"
            className="h-[400px] w-full border-0"
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
      </div>
    </section>
  );
}
