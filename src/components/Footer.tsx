import Link from "next/link";

const footerLinks = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-dark-card border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <h3 className="font-display text-2xl text-off-white mb-3">
              The Clean Canvas
            </h3>
            <p className="text-gray-text text-sm leading-relaxed">
              Professional painting services that transform your space.
              Serving Murfreesboro, TN and surrounding areas.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-off-white font-medium mb-4 text-sm uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-text hover:text-primary transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-off-white font-medium mb-4 text-sm uppercase tracking-wider">
              Contact
            </h4>
            <ul className="space-y-2 text-sm text-gray-text">
              <li>
                <a
                  href="tel:+16157966627"
                  className="hover:text-primary transition-colors"
                >
                  (615) 796-6627
                </a>
              </li>
              <li>Murfreesboro, TN</li>
              <li>4622 Cynthia Ln</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/5 text-center">
          <p className="text-gray-text text-xs">
            &copy; {new Date().getFullYear()} The Clean Canvas. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
