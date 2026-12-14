import Link from "next/link";

/* Next <Link> for page routes; plain <a> for homepage hash links (/#pharmacy)
   so the browser fires `hashchange` and the college tabs can react. */
export default function SmartLink({ href, ...props }) {
  return href.startsWith("/#") ? <a href={href} {...props} /> : <Link href={href} {...props} />;
}
