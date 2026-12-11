import { CERTIFICATIONS } from '@/data/content'

const cardBase =
  'flex h-full flex-col gap-[10px] rounded-[9px] border border-ink/[.12] p-[20px]'

export default function Certifications() {
  return (
    <section id="certifications" className="px-section border-t border-ink/[.09] py-14">
      <div className="mb-2 flex items-baseline gap-[14px]">
        <h2 className="text-[26px] font-bold tracking-[-.035em]">Certifications</h2>
        <span className="font-mono text-[11px] text-ink/[.32]">verified credentials</span>
      </div>
      <p className="mb-6 max-w-[58ch] text-[14.5px] leading-[1.6] text-ink/[.5]">
        Credentials across AI engineering, cloud and foundations — the verifiable
        ones link out to their credential pages.
      </p>

      <div className="grid grid-cols-1 gap-[14px] min-[600px]:grid-cols-2 min-[900px]:grid-cols-3">
        {CERTIFICATIONS.map((cert) => {
          const kicker = cert.year ? `${cert.issuer} · ${cert.year}` : cert.issuer
          const title = (
            <span className="text-[15px] font-semibold leading-[1.3] tracking-[-.02em]">
              {cert.name}
            </span>
          )
          const eyebrow = (
            <span className="font-mono text-[9.5px] uppercase tracking-[.1em] text-ink/[.38]">
              {kicker}
            </span>
          )

          if (cert.href) {
            return (
              <a
                key={cert.name}
                href={cert.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`${cardBase} text-inherit no-underline transition-colors hover:border-[rgba(229,24,255,.5)]`}
              >
                {eyebrow}
                {title}
                <span className="mt-auto font-mono text-[10.5px] text-lilac">Verify ↗</span>
              </a>
            )
          }

          return (
            <div key={cert.name} className={cardBase}>
              {eyebrow}
              {title}
            </div>
          )
        })}
      </div>
    </section>
  )
}
