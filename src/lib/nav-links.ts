export const navLinks = [
  { label: "Features", href: "/features" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const footerLinks = {
  product: [
    { label: "Learning Management", href: "/features#lms" },
    { label: "Mock Test Platform", href: "/features#mock-tests" },
    { label: "Discussion Forum", href: "/features#forum" },
    { label: "Live Classes", href: "/features#live-classes" },
    { label: "Analytics", href: "/features#analytics" },
    { label: "Admin Tools", href: "/features#admin" },
  ],
  company: [
    { label: "About us", href: "/about" },
    { label: "Pricing", href: "/pricing" },
    { label: "Contact sales", href: "/contact" },
  ],
  resources: [
    { label: "Book a demo", href: "/contact" },
    { label: "Security & trust", href: "/about#trust" },
    { label: "FAQ", href: "/pricing#faq" },
  ],
} as const;
