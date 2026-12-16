export type NavItem =
  | { label: string; href: string }
  | {
      label: string;
      children: {
        label: string;
        href: string;
        disabled?: boolean;
      }[];
    };

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Who it’s for",
    children: [
      { label: "Learners", href: "/learners", disabled: true },
      { label: "Families", href: "/families" },
      { label: "Find a Tutor", href: "/find-a-tutor", disabled: true },
      { label: "Home Schooling", href: "/home-education" },
      { label: "Independent Tutors", href: "/tutors" },
      { label: "Tuition Centres", href: "/tuition-centres" },
      { label: "Affiliates", href: "/affiliates" },
    ],
  },
  {
    label: "Why AttoLearn",
    children: [
      { label: "Learning Philosophy", href: "/why-attolearn" },
      { label: "Assessment & Paper Generator", href: "/paper-generator" },
      { label: "Curriculum Coverage", href: "/curriculum-coverage", disabled: true },
    ],
  },
  { label: "Adaptive Learning", href: "/adaptive-learning" },
  { label: "Pricing", href: "/pricing" },
  { label: "Download the App", href: "/download-the-app" },
  {
    label: "Help",
    children: [
      { label: "FAQ", href: "/faq" },
      { label: "Start Here", href: "/start-here" },
      { label: "Safety & Trust", href: "/safety-and-trust" },
      { label: "Contact & Locations", href: "/contact" },
    ],
  },
];
