import { FaFacebookF, FaInstagram } from "react-icons/fa6";

export default function SocialMedia() {
  return (
    <div className="flex gap-4">
      <a
        href="https://www.facebook.com/pachamuthu"
        aria-label="Facebook"
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-9 w-9 items-center justify-center rounded-full bg-charcoal text-white transition-colors hover:bg-brand"
      >
        <FaFacebookF className="text-base" />
      </a>

      <a
        href="https://www.instagram.com/pachamuthu"
        aria-label="Instagram"
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-9 w-9 items-center justify-center rounded-full bg-charcoal text-white transition-colors hover:bg-brand"
      >
        <FaInstagram className="text-base" />
      </a>
    </div>
  );
}