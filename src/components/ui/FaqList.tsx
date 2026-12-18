export function FaqList({ faqs }: { faqs: { question: string; answer: string }[] }) {
  return (
    <div className="divide-y divide-line rounded-2xl border border-line bg-paper">
      {faqs.map((faq) => (
        <details key={faq.question} className="group px-5 py-4">
          <summary className="cursor-pointer list-none font-semibold text-ink marker:content-none">
            <span className="flex items-start justify-between gap-4">
              {faq.question}
              <span className="text-parade group-open:hidden">+</span>
              <span className="hidden text-parade group-open:inline">–</span>
            </span>
          </summary>
          <p className="mt-3 max-w-prose text-[15px] leading-relaxed text-muted">{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}
