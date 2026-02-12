import { Project } from './types';

export const projects: Project[] = [
  {
    id: 1,
    title: "Fintech Dashboard",
    category: "Product Design",
    description: "Reimagining financial data visualization for enterprise clients.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2670&auto=format&fit=crop",
    client: "NovaBank Corp",
    year: "2023",
    role: "Lead Product Designer",
    challenge: "Users were overwhelmed by dense tabular data and legacy interfaces, leading to a 40% drop-off in the analytics module. The goal was to simplify complex financial workflows without losing data granularity.",
    solution: "We implemented a modular widget system allowing users to customize their dashboard. We used a dark-themed UI to reduce eye strain for power users and introduced 'Smart Summaries' powered by AI to highlight anomalies.",
    results: [
      { label: "User Retention", value: "+45%" },
      { label: "Task Speed", value: "2.5x" },
      { label: "Adoption", value: "92%" }
    ],
    stack: ["Figma", "React", "D3.js"],
    gallery: [
      "https://images.unsplash.com/photo-1642427749670-f20e2e76ed8c?q=80&w=2680&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=2574&auto=format&fit=crop"
    ]
  },
  {
    id: 2,
    title: "E-Commerce App",
    category: "Mobile UX",
    description: "A seamless shopping experience with AI-driven recommendations.",
    image: "https://images.unsplash.com/photo-1661956602116-aa6865609028?q=80&w=2664&auto=format&fit=crop",
    client: "Lumina Fashion",
    year: "2024",
    role: "UX Researcher & UI Designer",
    challenge: "High cart abandonment rates on mobile devices due to a frictionless checkout process and poor product discovery.",
    solution: "Designed a 'Swipe-to-Shop' interface inspired by social media patterns. Integrated a one-tap checkout with Apple Pay and Google Pay, and used on-device ML for instant style matching.",
    results: [
      { label: "Conversion", value: "+18%" },
      { label: "Cart Aband.", value: "-25%" },
      { label: "Avg Order", value: "$85" }
    ],
    stack: ["Figma", "SwiftUI", "ProtoPie"],
    gallery: [
      "https://images.unsplash.com/photo-1607082349566-187342175e2f?q=80&w=2670&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?q=80&w=2670&auto=format&fit=crop"
    ]
  },
  {
    id: 3,
    title: "Health Tracker",
    category: "IoT & Interface",
    description: "Connecting wearable data to actionable health insights.",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2670&auto=format&fit=crop",
    client: "Vitality Systems",
    year: "2022",
    role: "Senior UI Designer",
    challenge: "Users found raw health data intimidating and lacked motivation to maintain daily streaks.",
    solution: "Created a gamified interface where health metrics nourish a digital 'garden'. The cleaner the data (better health), the more the garden blooms. Abstracted complex graphs into simple daily scores.",
    results: [
      { label: "DAU", value: "150k" },
      { label: "Engagement", value: "+60%" },
      { label: "Store Rating", value: "4.9" }
    ],
    stack: ["Adobe XD", "Flutter", "Lottie"],
    gallery: [
      "https://images.unsplash.com/photo-1550989460-0adf9ea622e2?q=80&w=2574&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1576678927484-cc907957088c?q=80&w=2574&auto=format&fit=crop"
    ]
  },
  {
    id: 4,
    title: "SaaS Analytics",
    category: "Web Application",
    description: "Complex data made simple through clean, modular design.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop",
    client: "DataFlow Inc",
    year: "2023",
    role: "Product Designer",
    challenge: "Enterprise users needed to manage thousands of data points without latency or visual clutter.",
    solution: "Developed a 'Progressive Disclosure' interface where details are only loaded on demand. Utilized a high-contrast minimalist palette to make data scanning effortless.",
    results: [
      { label: "Load Time", value: "-1.2s" },
      { label: "NPS Score", value: "+24" },
      { label: "Efficiency", value: "High" }
    ],
    stack: ["Figma", "Vue.js", "Tailwind"],
    gallery: [
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2670&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2670&auto=format&fit=crop"
    ]
  }
];