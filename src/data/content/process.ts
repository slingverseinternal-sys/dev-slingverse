export const process = {
  headerPrefix: "How We ",
  headerHighlighted: "Operate",
  description: "Our streamlined workflow ensures rapid delivery without compromising on quality or innovation.",
  cta: {
    label: "Book a Discovery Call",
    href: "/contact",
    variant: "primary" as const,
    showArrow: true
  },
  steps: [
    {
      id: "01",
      title: "Discovery",
      desc: "Deep dive into your business goals and user needs.",
      iconName: "Lightbulb",
      color: "bg-blue-500/10 text-blue-500"
    },
    {
      id: "02",
      title: "Design",
      desc: "High-fidelity prototypes that push UI/UX boundaries.",
      iconName: "Layers",
      color: "bg-purple-500/10 text-purple-500"
    },
    {
      id: "03",
      title: "Agile Build",
      desc: "Iterative development with continuous feedback.",
      iconName: "Zap",
      color: "bg-accent/10 text-accent"
    },
    {
      id: "04",
      title: "Scale",
      desc: "Precision deployment and ongoing growth support.",
      iconName: "Rocket",
      color: "bg-green-500/10 text-green-500"
    }
  ]
};
