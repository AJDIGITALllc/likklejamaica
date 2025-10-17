import Link from "next/link";

const sitemap = {
  Shop: [
    ["Deals", "/deals"],
    ["Food", "/food"],
    ["Events", "/events"],
    ["Nearby", "/nearby"],
    ["Travel", "/travel"],
    ["Stay", "/stay"],
  ],
  "For Merchants": [
    ["Join", "/merchants/join"],
    ["Pricing", "/merchants/pricing"],
    ["Guidelines", "/merchants/guidelines"],
    ["Dashboard", "/dashboard"],
  ],
  Company: [
    ["About", "/about"],
    ["Careers", "/careers"],
    ["Press", "/press"],
    ["Contact", "/contact"],
  ],
  Legal: [
    ["Terms", "/terms"],
    ["Privacy", "/privacy"],
    ["Cookies", "/cookies"],
  ],
};

const socials = [
  { label: "Instagram", short: "IG", href: "https://instagram.com/likklejamaica" },
  { label: "TikTok", short: "TT", href: "https://tiktok.com/@likklejamaica" },
  { label: "Facebook", short: "FB", href: "https://facebook.com/likklejamaica" },
  { label: "YouTube", short: "YT", href: "https://youtube.com/@likklejamaica" },
  { label: "LinkedIn", short: "IN", href: "https://linkedin.com/company/likklejamaica" },
];

export default function Footer() {
  return (
    <footer className="bg-[#0B1220] text-white mt-12">
      <div className="max-w-7xl mx-auto px-4 py-12 grid gap-8 sm:grid-cols-2 md:grid-cols-4">
        {Object.entries(sitemap).map(([section, links]) => (
          <div key={section}>
            <h4 className="font-semibold mb-3 text-lg">{section}</h4>
            <ul className="space-y-2">
              {links.map(([label, href]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-gray-300 hover:text-white transition"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      
      <div className="max-w-7xl mx-auto px-4 pb-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-6">
          <div className="flex items-center gap-4">
            {socials.map((s) => (
              <a
                key={s.short}
                aria-label={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-white font-semibold transition"
              >
                {s.short}
              </a>
            ))}
          </div>
          <p className="text-sm text-gray-400">
            &copy; {new Date().getFullYear()} Likkle Jamaica • likklejamaica.co
          </p>
        </div>
      </div>
    </footer>
  );
}
