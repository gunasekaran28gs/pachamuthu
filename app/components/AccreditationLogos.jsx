import Image from "next/image";
import { accreditations } from "@/lib/site";

export default function AccreditationLogos({ className = "" }) {
  return (
    <ul
      aria-label="Approved and affiliated by"
      className={`items-center gap-2 rounded-2xl border border-line bg-white p-2 ${className}`}
    >
      {accreditations.map(({ title, src, width, height }) => (
        <li
          key={src}
          title={title}
          className="group flex h-12 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-line/60 bg-white p-1.5 shadow-sm transition duration-300 ease-out hover:-translate-y-0.5 hover:border-gold/60 hover:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0"
        >
          <Image
            src={src}
            alt={title}
            width={width}
            height={height}
            sizes="56px"
            className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-110 motion-reduce:group-hover:scale-100"
          />
        </li>
      ))}
    </ul>
  );
}
