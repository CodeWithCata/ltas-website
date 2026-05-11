export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export const mainNavigation: NavItem[] = [
  { label: "Acasă", href: "/" },
  { label: "Despre noi", href: "/about" },
  {
    label: "Academic",
    href: "/academic",
    children: [
      { label: "Programe", href: "/academic#programs" },
      { label: "Orar", href: "/academic#schedule" },
      { label: "Profesori", href: "/academic#teachers" },
      { label: "Resurse", href: "/academic#resources" },
    ],
  },
  { label: "Admitere", href: "/admissions" },
  { label: "Examene", href: "/exams" },
  { label: "Activități", href: "/activities" },
  { label: "Știri", href: "/news" },
  { label: "Contact", href: "/contact" },
];

export const topBarInfo = {
  phone: "+40 241 123 456",
  email: "contact@liceulanghelsaligny.ro",
};