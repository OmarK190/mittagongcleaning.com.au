import Link from "next/link";
import { SITE } from "@/config/site";

export function StickyCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-paper p-3 md:hidden">
      <div className="grid grid-cols-2 gap-2">
        <a href={SITE.phoneHref} className="btn btn-dark">
          Call {SITE.phoneDisplay}
        </a>
        <Link href="/get-a-quote" className="btn btn-primary">
          Free quote
        </Link>
      </div>
    </div>
  );
}
