import { useState } from 'react';
import Taikee from '~/assets/projects/taikee.png';
import Vika from '~/assets/projects/vika.png';
const PROJECTS = [
  {
    title: 'CPA Review School of the Philippines',
    role: 'Developer & Consultant',
    // year: 'Since 2020',
    description:
      'One of the best and largest CPA review centers in the Philippines. A long-term client since 2020, providing development and consulting services for their online learning platform.',
    contributions: [
      "Managed and maintained CPAR's Learning Management System (LMS) built on Moodle, ensuring smooth operation and timely updates.",
      'Developed custom features to prevent piracy, such as secure content delivery and user authentication enhancements.',
      'Provided ongoing support and improvements to the LMS, enhancing the user experience for both students and administrators.',
    ],
  },
  {
    title: 'Guroo AI',
    role: 'Forward Deployed Engineer',
    description:
      'Guroo AI is an AI-powered learning platform that provides personalized learning experiences catered towards executives.',
    contributions: [
      'Built the initial version of the Guroo AI platform, including the core learning experience and user interface.',
      'Implemented integrations with AI services to provide personalized learning paths and content recommendations for users.',
      'Worked closely with the founding team to iterate on the product based on user feedback and market needs.',
    ],
    urls: [
      {
        label: 'Website',
        url: 'https://learning.guroo.io/',
      },
    ],
  },
  {
    title: 'Trust IQ',
    role: 'Developer',
    // year: 2024,
    description:
      'Product catalog and landing page for Trust IQ, a company that provides AI solutions for businesses.',
    contributions: [
      'Developed whole website end to end, including the product catalog and landing page.',
      "Integrated with company's CMS to allow for easy content updates and live previews.",
    ],
    urls: [
      {
        label: 'Website',
        url: 'https://trustiq.ai/',
      },
    ],
  },

  {
    title: 'Novellino Wines',
    role: 'Developer',
    // year: 2026,
    description: 'An e-commerce website for Novellino Wines, a boutique winery.',
    contributions: [
      'Currently in development, building the e-commerce storefront and integrating with payment gateways.',
    ],
    urls: [
      {
        label: 'Website',
        url: 'https://novellino.com/',
      },
    ],
  },
  {
    title: 'Vika Sports',
    description:
      "A website for Vika Sports, a women's athletic brand. Contracted to build a landing page. Built with Astro.",
    role: 'Developer',
    // year: 2024,
    // TODO: edit these draft contribution bullets
    contributions: [],
  },
  {
    title: 'Bball HQ',
    description:
      'An advanced NBA Fantasy Basketball platform that provides tools for users to analyze and manage their fantasy teams.',
    role: 'Designer & Developer',
    // year: 2024,
    // TODO: edit these draft contribution bullets
    contributions: [
      'Designed and built the full platform end to end.',
      'Created the analysis and team-management tooling for users.',
    ],
  },
  // {
  //   title: 'The Canvas Jewelry',
  //   description:
  //     'An e-commerce website for a jewelry company. Included a CMS for managing products, and deployments.',
  //   role: 'Designer & Developer',
  //   year: 2022,
  //   // TODO: edit these draft contribution bullets
  //   contributions: [
  //     'Designed and developed the e-commerce storefront.',
  //     'Built a CMS for managing products and handled deployments.',
  //   ],
  // },
] as Array<{
  title: string;
  description: string;
  image: string;
  role: string;
  year?: number;
  contributions?: string[];
  urls?: [
    {
      label: string;
      url: string;
    },
  ];
}>;

const formatDomain = (url: string) =>
  url
    .replace(/^https?:\/\//, '')
    .replace(/^www\./, '')
    .replace(/\/$/, '');

const ProjectCard = ({
  image,
  title,
  description,
  role,
  year,
  contributions,
  urls,
  showContributions,
}: (typeof PROJECTS)[number] & { showContributions: boolean }) => {
  return (
    <div className="flex flex-col gap-2">
      <div>
        <div className="flex gap-2 items-center">
          <h4 className="font-extralight text-xl">{title}</h4>
          <div className="inline-block h-px w-4 dark:bg-black-muted bg-white-muted" />
          <span className="text-white-muted dark:text-black-muted font-light">{year}</span>
          {/* <span className="text-gray-500 dark:text-gray-400 text-sm">{year}</span> */}
        </div>
        <span className="text-white-muted dark:text-black-muted">{role}</span>
      </div>
      {showContributions && contributions?.length ? (
        <ul className="list-disc pl-5 space-y-1 marker:text-accent">
          {contributions.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      ) : (
        <p className="">{description}</p>
      )}
      {urls?.length ? (
        <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1">
          {urls.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm text-white-muted dark:text-black-muted hover:text-accent dark:hover:text-accent transition-colors duration-200"
            >
              <span aria-hidden="true">↗</span>
              {formatDomain(link.url)}
            </a>
          ))}
        </div>
      ) : null}
      {/* <div className="border rounded-xs w-fit overflow-hidden relative border-gray-500">
        <img src={image} alt="Project Thumbnail" className="h-48 object-cover aspect-[1.85]" />
      </div> */}
    </div>
  );
};

export const ProjectsSection = () => {
  const [showContributions, setShowContributions] = useState(false);

  return (
    <section className="section relative z-10" id="projects">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <h2 className="font-extralight text-xl italic"> Projects/Clients </h2>
          <div className="w-3 bg-accent h-0.5" />
        </div>
        <button
          type="button"
          onClick={() => setShowContributions((prev) => !prev)}
          aria-pressed={showContributions}
          className="font-extralight text-sm italic underline-offset-4 hover:underline hover:text-accent transition-colors duration-200"
        >
          {showContributions ? 'Hide details' : 'What I did'}
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 mt-8">
        {PROJECTS.map((project, index) => (
          <ProjectCard key={index} {...project} showContributions={showContributions} />
        ))}
      </div>
    </section>
  );
};
