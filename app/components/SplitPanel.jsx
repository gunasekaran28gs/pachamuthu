import Image from "next/image";

/* Framed text card on a tinted background, beside a full-height photo. */
export default function SplitPanel({ image, alt, tone = "bg-linen", reverse = false, children }) {
  return (
    <div className="grid lg:grid-cols-2">
      <div
        className={`flex items-center justify-center px-4 py-8 sm:px-10 lg:min-h-[620px] lg:py-10 ${tone} ${
          reverse ? "lg:order-2" : ""
        }`}
      >
        <div className="flex w-full max-w-xl self-stretch bg-linen-light p-3 sm:p-6">
          <div className="flex w-full flex-col items-center justify-center border border-charcoal/20 px-5 py-10 text-center sm:px-10">
            {children}
          </div>
        </div>
      </div>
      <div className="relative min-h-[300px] sm:min-h-[420px]">
        <Image
          src={image}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
    </div>
  );
}
