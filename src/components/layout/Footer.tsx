import { Container } from "@/components/common/Container";
import { business } from "@/data/business";
import { getDirectionsUrl, getPhoneHref, getWhatsAppUrl } from "@/lib/links";

export function Footer() {
  const { business: info, navLinks, footer, contact } = business;

  return (
    <footer className="border-t border-border bg-primary py-14 text-white sm:py-16">
      <Container>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          <div className="sm:col-span-2 lg:col-span-1">
            <p className="font-heading text-2xl font-semibold">{info.name}</p>
            <p className="mt-3 text-sm leading-relaxed text-white/65">
              {footer.tagline}
            </p>
            <p className="mt-2 text-sm text-gold">{info.location}</p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-gold">
              Explore
            </p>
            <ul className="mt-4 space-y-2">
              {navLinks.slice(1, 6).map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-gold">
              Contact
            </p>
            <ul className="mt-4 space-y-2 text-sm text-white/70">
              <li>
                <a href={getPhoneHref()} className="hover:text-white">
                  {contact.info.phone}
                </a>
              </li>
              <li>{contact.info.hours}</li>
              <li>
                <a
                  href={getDirectionsUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  Get Directions
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-gold">
              Connect
            </p>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-sm font-medium text-gold transition-colors hover:text-gold-light"
            >
              Message on WhatsApp →
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-8 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>{footer.copyright}</p>
          <p>Retail & Wholesale · Lawspet Main Road</p>
        </div>
      </Container>
    </footer>
  );
}
