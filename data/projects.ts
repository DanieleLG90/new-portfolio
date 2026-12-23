export interface Project {
  id: string;
  title: string;
  tag: string;
  description: string;
  longDescription: string;
  tags: string[];
  desktopImage: string;
  mobileImage: string;
  liveUrl?: string;
  githubUrl?: string;
}

export const PROJECTS_DATA: Project[] = [
 {
    id: "perla-nera",
    title: "Perla Nera Guest House",
    tag: "Live · Client project",
    description:
      "Multilingual website (IT / EN / DE) built with Next.js and Headless WordPress, live in production.",
    longDescription:
      "Designed and engineered a bespoke web platform for a seaside guest house. Built with Next.js and Tailwind CSS for a fast, SEO-optimised front end, decoupled from a Headless WordPress REST API so content stays easy to manage. The site is live in three languages (Italian, English, German) for international guests and deployed on Vercel.",
    tags: ["Next.js", "Headless WordPress", "Tailwind CSS", "Vercel"],
    desktopImage: "/img-progetti/perla nera desktop.png",
    mobileImage: "/img-progetti/perla nera mobile.png",
    liveUrl: "https://www.perlaneraguesthouse.it/it",
  },
  {
    id: "femer-beauty",
    title: "Femer Beauty Suite",
    tag: "In progress · Awaiting client content",
    description:
      "Headless Next.js storefront powered by a customized WordPress backend via Advanced Custom Fields (ACF).",
    longDescription:
      "Built a high-performance web application combining the speed and modern UI of Next.js and Tailwind CSS with a flexible headless WordPress backend. Leveraged ACF REST API payloads and dynamic slug rendering so content updates stay fast and simple for the client. The full structure is complete and live in staging; final content integration is pending from the client.",
    tags: ["Next.js", "Tailwind CSS", "Headless WP", "TypeScript"],
    desktopImage: "/img-progetti/femer desktop.png",
    mobileImage: "/img-progetti/femer mobile.png",
    liveUrl: "https://femer-beautysuite.vercel.app/",
  },
];
