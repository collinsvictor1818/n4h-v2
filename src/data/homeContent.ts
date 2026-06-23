export interface EventItem {
  title: string;
  date: string;
  location: string;
  description: string;
  link: string;
}

export const homeContent = {
  hero: {
    title: "Healthy Planet, \b Healthy People, Healthy Animals",
    subtitle: "Upstream pandemic prevention by strengthening the environmental aspects of One Health."
  },
  whyItMatters: {
    title: "Why This Matters",
    paragraphs: [
      "Pandemics are not random—they are driven by how we interact with nature.",
      "As ecosystems are degraded and biodiversity is lost, the risk of disease transmission spilling over from animals to humans increases.",
      "Protecting nature is one of the most effective and cost-efficient ways to protect human health."
    ]
  },
  whatIsN4H: {
    title: "What is Nature for Health?",
    paragraphs: [
      "Nature for Health (N4H) is a global initiative working to prevent pandemics by addressing their environmental drivers.",
      "We strengthen the One Health approach—recognizing the deep linkages between human, animal, and ecosystem health.",
      "Through diverse partnerships, N4H supports direct action, policy development, and capacity building at country and regional levels.",
      "N4H takes a systems approach to implementing preventative One Health through demonstrating evidence, operationalizing actions, enabling capacity, and sustaining collaboration."
    ],
    ctaText: "More about us",
    ctaPath: "/about"
  },
  projectsPreview: {
    title: "Our Projects",
    phase1: {
      title: "Phase 1: Foundation and Learning",
      description: "Initial partner countries focused on building systems, testing approaches, and generating evidence to inform action.",
      linkText: "Phase 1 Countries",
      linkPath: "/phase1"
    },
    phase2: {
      title: "Phase 2: Expansion and Scale",
      description: "Expanding to additional countries and jurisdictions, building on lessons learned to scale impact and strengthen systems.",
      linkText: "Phase 2 Jurisdictions",
      linkPath: "/phase2"
    }
  },
  scopingGuidePrompt: {
    title: "Our Scoping Guide",
    description: "Our Scoping Guide provides a practical toolkit for implementing a systemic approach to pandemic risk reduction. It helps partners navigate complexity, work collaboratively, and design effective, context-specific actions.",
    ctaText: "Download now",
    ctaPath: "/scoping-guide"
  },
  events: [
    {
      title: "CBD SBSTTA-28",
      date: "July 27, 2026 - August 1, 2026",
      location: "Nairobi, Nairobi County, Kenya",
      description: "The CBD Secretariat and the United Nations Environment Programme will convene a meeting to review progress on the Global Biodiversity Framework and address key issues including synthetic biology, wildlife management, and marine biodiversity.",
      link: "https://www.cbd.int"
    },
    {
      title: "CBD SBI 7",
      date: "August 4, 2026 - August 12, 2026",
      location: "Nairobi, Nairobi County, Kenya",
      description: "The Seventh SBI meeting, organized by the CBD Secretariat and United Nations Environment Programme, will review progress on the Kunming-Montreal Biodiversity Framework, covering monitoring, resource mobilization, synthetic biology, and biosafety.",
      link: "https://www.cbd.int"
    },
    {
      title: "CBD COP 17",
      date: "October 19, 2026 - October 30, 2026",
      location: "Yerevan, Armenia",
      description: "COP 17 in Yerevan will review progress on the Kunming-Montreal Biodiversity Framework, focusing on monitoring, indigenous rights, synthetic biology, wildlife and marine biodiversity, and international cooperation.",
      link: "https://www.cbd.int"
    }
  ] as EventItem[]
};
