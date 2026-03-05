import { SiBehance, SiInstagram, SiLinkedin } from "react-icons/si";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Team", href: "#team" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  const handleNavClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-surface-1 border-t border-border">
      {/* Top section */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              <img
                src="/assets/generated/logo-transparent.dim_400x120.png"
                alt="Urban Hevan"
                className="h-10 w-auto object-contain"
              />
            </button>
            <p className="text-text-secondary text-sm leading-relaxed max-w-xs">
              Architecture and interior design that transcends the ordinary.
              Crafting timeless spaces for a more beautiful world.
            </p>
            {/* Social */}
            <div className="flex items-center gap-4 mt-2">
              {[
                { Icon: SiInstagram, label: "Instagram", href: "#" },
                { Icon: SiLinkedin, label: "LinkedIn", href: "#" },
                { Icon: SiBehance, label: "Behance", href: "#" },
              ].map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 border border-border flex items-center justify-center text-text-muted hover:text-gold hover:border-gold transition-all duration-300"
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p className="section-label mb-5">Navigation</p>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className="text-text-secondary hover:text-gold text-sm transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="section-label mb-5">Contact</p>
            <div className="space-y-3 text-text-secondary text-sm">
              <p>Urban Hevan Studio</p>
              <p>Bandra West, Mumbai, India</p>
              <p className="mt-4">
                <a
                  href="mailto:studio@urbanhevan.com"
                  className="hover:text-gold transition-colors duration-300"
                >
                  studio@urbanhevan.com
                </a>
              </p>
              <p>
                <a
                  href="tel:+919876543210"
                  className="hover:text-gold transition-colors duration-300"
                >
                  +91 98765 43210
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Gold divider */}
      <div className="gold-line" />

      {/* Bottom bar */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-text-muted text-xs font-heading">
          © {currentYear} Urban Hevan. All rights reserved.
        </p>
        <p className="text-text-muted text-xs font-heading">
          Built with ♥ using{" "}
          <a
            href={caffeineUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gold transition-colors duration-300"
          >
            caffeine.ai
          </a>
        </p>
      </div>
    </footer>
  );
}
