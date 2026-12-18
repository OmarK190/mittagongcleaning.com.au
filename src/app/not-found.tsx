import Link from "next/link";
import { SITE } from "@/config/site";

export default function NotFound() {
  return (
    <div className="container-page py-20 text-center">
      <p className="text-sm font-semibold uppercase tracking-wide text-parade">404</p>
      <h1 className="mt-3 font-display text-4xl text-olive">That page is not on this site</h1>
      <p className="mx-auto mt-4 max-w-lg text-muted">
        Try the homepage, pricing, or a suburb page. For a quote, call {SITE.phoneDisplay}.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn btn-primary">
          Home
        </Link>
        <Link href="/get-a-quote" className="btn btn-dark">
          Get a quote
        </Link>
      </div>
    </div>
  );
}
