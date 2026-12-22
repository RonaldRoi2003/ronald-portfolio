
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import type { Metadata } from "next";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  FileText,
  Code2,
} from "lucide-react";

type DetailSection = {
  title: string;
  paragraphs?: string[];
  points?: string[];
};

type ProjectCaseStudy = {
  number: string;
  category: string;
  title: string;
  subtitle: string;
  status: string;
  overview: string;
  technologies: string[];
  sections: DetailSection[];
  currentStatus: string[];
  limitations: string[];
};

const projectDetails: Record<string, ProjectCaseStudy> = {
  "predictive-maintenance": {
    number: "01",
    category: "ACADEMIC DISSERTATION · MACHINE LEARNING · IoT",
    title:
      "Predictive Maintenance of Handpumps Using Acoustic Vibration and Machine Learning",
    subtitle:
      "An intelligent maintenance research project exploring acoustic and vibration analysis for identifying potential mechanical faults in rural handpumps.",
    status: "Research Prototype",
    overview:
      "This project explores the use of acoustic and vibration signals combined with machine learning to support predictive maintenance of rural handpumps. The research focuses on identifying potential mechanical problems earlier, reducing dependence on reactive maintenance practices and supporting more informed maintenance decisions.",
    technologies: [
      "Python",
      "Machine Learning",
      "ESP32",
      "Acoustic Sensing",
      "Vibration Sensing",
      "Signal Processing",
      "SQLite",
      "Dashboard Development",
    ],
    sections: [
      {
        title: "Problem Statement",
        paragraphs: [
          "Rural handpump maintenance often depends on users reporting faults after equipment performance has deteriorated or a pump has stopped working.",
          "This project investigates whether acoustic and vibration information can provide useful indicators of developing mechanical problems and support earlier fault identification.",
        ],
      },
      {
        title: "Project Objectives",
        points: [
          "Explore acoustic and vibration sensing for monitoring handpump mechanical behaviour.",
          "Extract signal-processing features that support machine-learning analysis.",
          "Train machine-learning models to distinguish between different handpump condition categories.",
          "Develop a dashboard for presenting monitoring information and model outputs.",
          "Explore a low-cost ESP32-based sensing architecture.",
        ],
      },
      {
        title: "Research Methodology",
        paragraphs: [
          "The project followed a design-and-development research approach. Telephone interviews were conducted with maintenance technicians, water committee members and rural water supply personnel to understand maintenance practices and operational challenges.",
          "Purposive sampling was used to identify participants with relevant experience in rural water supply and handpump maintenance.",
        ],
      },
      {
        title: "Technical Approach",
        paragraphs: [
          "The technical work explored acoustic and vibration signals, signal processing, feature extraction and machine-learning classification. The investigated condition categories included Healthy, Internal Leakage and Bearing Friction.",
        ],
        points: [
          "Explored acoustic and vibration sensor data.",
          "Prepared signal-derived features, including RMS, for machine-learning analysis.",
          "Trained machine-learning models for handpump condition classification.",
          "Developed a monitoring dashboard to present system information.",
          "Partially implemented the ESP32-based hardware arrangement.",
        ],
      },
      {
        title: "Machine Learning and Evaluation",
        paragraphs: [
          "Machine-learning development focused on classifying handpump conditions using acoustic and vibration information. Accuracy, precision, recall and F1-score were considered as evaluation measures.",
          "Numerical performance results are not included here because verified final evaluation figures have not been provided for publication in this portfolio.",
        ],
      },
    ],
    currentStatus: [
      "Machine-learning models trained.",
      "Monitoring dashboard developed.",
      "Hardware partially implemented.",
      "Demonstration conducted through simulation.",
    ],
    limitations: [
      "The hardware implementation is partial.",
      "The complete real-time sensor-to-dashboard system has not been fully integrated and validated.",
      "The demonstration used simulation; real-world field validation has not been completed.",
    ],
  },

  civiclens: {
    number: "02",
    category: "INDEPENDENT PROJECT · CIVIC TECHNOLOGY",
    title: "CivicLens",
    subtitle:
      "A civic information and claim-verification platform designed to support structured review of public claims and their sources.",
    status: "In Development",
    overview:
      "CivicLens is an independent software project designed to provide a structured environment for submitting public claims, examining supporting information and managing fact-checking workflows. The project is intended to support accessible civic information and more organised claim review, with South Sudan as its intended context.",
    technologies: [
      "Python",
      "Django",
      "Django REST Framework",
      "Next.js",
      "React",
      "JavaScript",
      "REST APIs",
      "Database Design",
    ],
    sections: [
      {
        title: "Problem and Motivation",
        paragraphs: [
          "Public claims can circulate without adequate context, reliable sourcing or a clear process for examination. Readers may find it difficult to distinguish verified information from claims that still require investigation.",
          "CivicLens explores how a digital platform can organise claim submissions, source information and reviewer-led fact-checking within one workflow.",
        ],
      },
      {
        title: "Project Objectives",
        points: [
          "Provide a public interface for submitting claims for review.",
          "Organise information about claims and their supporting sources.",
          "Provide reviewers with a dedicated workspace for examining submitted claims.",
          "Support structured fact-checking and verdict recording.",
          "Build a maintainable backend and frontend connected through REST APIs.",
        ],
      },
      {
        title: "Main Features and Workflow",
        points: [
          "Public claim submission and claim-checking interface.",
          "Claim status handling while submissions await review.",
          "Reviewer authentication and a dedicated reviewer dashboard.",
          "Claim review and fact-check submission workflow.",
          "Source management and source classification.",
          "Separate application modules for claims, elections, sources, reports and fact-checking.",
        ],
      },
      {
        title: "System Architecture and Technologies",
        paragraphs: [
          "The backend is developed using Django and Django REST Framework, while the frontend uses Next.js and React. The two sides communicate through API-based interactions.",
          "The application separates public claim submission activities from reviewer-only functions. This creates a clearer workflow between people submitting claims and reviewers responsible for examining them.",
        ],
      },
      {
        title: "Development Approach",
        paragraphs: [
          "The project is being developed incrementally, with attention to backend organisation, frontend usability, source classification and the claim review process.",
          "The work includes developing the data structures and application modules needed to manage claims, sources, elections, fact-checks and reports.",
        ],
      },
    ],
    currentStatus: [
      "Django and Django REST Framework backend developed.",
      "Next.js and React frontend developed.",
      "Public claim submission and reviewer workflows implemented.",
      "Source management and classification features being developed.",
      "Project remains in development.",
    ],
    limitations: [
      "The project is still being developed and is not presented as a fully operational public fact-checking service.",
      "No production deployment, large-scale user testing or verified real-world impact is claimed.",
      "The reliability of individual fact-checks depends on the quality of evidence and the review process.",
    ],
  },

  "hotel-business-website": {
    number: "03",
    category: "INTERNSHIP · FRONTEND DEVELOPMENT · TEAM PROJECT",
    title: "Hotel Business Website",
    subtitle:
      "A collaborative website prototype for a hotel in Musanze, Rwanda, developed during a software development internship.",
    status: "Prototype · Not Deployed",
    overview:
      "This project was a team assignment undertaken during my Junior Software Developer internship at N@tcom in Kigali, Rwanda. The team worked on a prototype business website for a hotel in Musanze, with the aim of developing an online business presence.",
    technologies: [
      "React",
      "JavaScript",
      "CSS",
      "Frontend Development",
      "Database-Related Work",
      "Team Collaboration",
    ],
    sections: [
      {
        title: "Project Context",
        paragraphs: [
          "The internship involved working collaboratively with other developers on a hotel website prototype. The assignment provided an opportunity to apply frontend development skills in a team environment and experience a practical software development workflow.",
        ],
      },
      {
        title: "My Role and Contributions",
        points: [
          "Contributed primarily to frontend development using React.",
          "Participated in user-interface implementation.",
          "Took part in database-related activities.",
          "Collaborated with team members during the development process.",
        ],
      },
      {
        title: "Development Experience",
        paragraphs: [
          "The work provided practical exposure to collaborative development, dividing responsibilities and contributing to a shared software prototype.",
          "My internship contribution focused on frontend development and database-related activities. I did not develop backend APIs as part of this internship project.",
        ],
      },
    ],
    currentStatus: [
      "Frontend prototype work undertaken using React.",
      "Team collaboration and database-related activities completed during the internship.",
      "The website remained a prototype when the internship ended.",
    ],
    limitations: [
      "The project was not completed or deployed.",
      "The internship ended before the team finished the prototype.",
      "The project is presented as collaborative internship experience, not a completed production website.",
    ],
  },
};

// Generate all known project pages at build time
export function generateStaticParams() {
  return Object.keys(projectDetails).map((slug) => ({
    slug,
  }));
}

// Type for the dynamic project route
type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;

  if (!Object.prototype.hasOwnProperty.call(projectDetails, slug)) {
    return {
      title: "Project Not Found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const project = projectDetails[slug];

  return {
    title: project.title,
    description: project.subtitle,

    openGraph: {
      type: "article",
      title: project.title,
      description: project.subtitle,
    },
  };
}

// Loading screen while project details are resolved
function ProjectDetailsFallback() {
  return (
    <main className="portfolio-shell min-h-screen">
      <div className="container-main mx-auto max-w-6xl px-5 pt-32 sm:px-8">
        <p className="section-label">
          Loading project details...
        </p>
      </div>
    </main>
  );
}

// Main page with Suspense boundary
export default function ProjectDetailsPage({
  params,
}: ProjectPageProps) {
  return (
    <Suspense fallback={<ProjectDetailsFallback />}>
      <ProjectDetailsContent params={params} />
    </Suspense>
  );
}

// This component accesses the dynamic URL parameter
async function ProjectDetailsContent({
  params,
}: ProjectPageProps) {
  const { slug } = await params;

  if (!Object.prototype.hasOwnProperty.call(projectDetails, slug)) {
    notFound();
  }

  const project = projectDetails[slug];

  return (
    <main className="portfolio-shell min-h-screen overflow-x-clip">
      <div className="container-main mx-auto max-w-6xl px-5 pb-24 pt-28 sm:px-8">

        {/* BACK LINK */}
        <Link
          href="/#projects"
          className="mb-10 inline-flex items-center gap-2 text-sm text-gray-400 transition hover:text-[#b5f36b]"
        >
          <ArrowLeft size={16} />
          Back to projects
        </Link>

        {/* PROJECT HEADER */}
        <header className="max-w-4xl">
          <p className="section-label">
            PROJECT {project.number} / {project.category}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-[#b5f36b]/20 bg-[#b5f36b]/[0.06] px-3 py-1.5 text-xs font-medium text-[#b5f36b]">
              {project.status}
            </span>

            <span className="text-xs text-gray-600">
              Project Case Study
            </span>
          </div>

          <h1 className="mt-7 text-3xl leading-tight font-semibold tracking-tight text-white sm:text-5xl">
            {project.title}
          </h1>

          <p className="mt-5 max-w-3xl text-base leading-8 text-gray-400">
            {project.subtitle}
          </p>
        </header>


{/* CASE STUDY CONTENT */}
<div className="mt-14 space-y-6">

  {/* PROJECT OVERVIEW */}
  <section className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 sm:p-8">
    <div className="mb-5 flex items-center gap-3">
      <FileText size={20} className="text-[#b5f36b]" />

      <h2 className="text-xl font-semibold text-white">
        Project Overview
      </h2>
    </div>

    <p className="max-w-5xl text-sm leading-8 text-gray-400">
      {project.overview}
    </p>
  </section>

  {/* PROJECT DETAILS */}
  {project.sections.map((section, index) => (
    <section
      key={section.title}
      className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 sm:p-8"
    >
      <div className="mb-5 flex items-center gap-3">
        <span className="text-sm font-semibold text-[#b5f36b]">
          {String(index + 1).padStart(2, "0")}
        </span>

        <h2 className="text-xl font-semibold text-white">
          {section.title}
        </h2>
      </div>

      {section.paragraphs?.map((paragraph) => (
        <p
          key={paragraph}
          className="mb-4 max-w-5xl text-sm leading-8 text-gray-400 last:mb-0"
        >
          {paragraph}
        </p>
      ))}

      {section.points && (
        <ul className="space-y-4">
          {section.points.map((point) => (
            <li
              key={point}
              className="flex items-start gap-3 text-sm leading-7 text-gray-400"
            >
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b5f36b]" />
              {point}
            </li>
          ))}
        </ul>
      )}
    </section>
  ))}

  {/* TECHNOLOGIES AND IMPLEMENTATION STATUS */}
  <div className="grid gap-6 lg:grid-cols-2">

    {/* TECHNOLOGIES USED */}
    <section className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 sm:p-8">
      <div className="mb-6 flex items-center gap-3">
        <Code2 size={20} className="text-[#b5f36b]" />

        <h2 className="text-xl font-semibold text-white">
          Technologies Used
        </h2>
      </div>

      <p className="mb-5 text-sm leading-7 text-gray-500">
        Tools, technologies and frameworks used throughout this project.
      </p>

      <div className="flex flex-wrap gap-2">
        {project.technologies.map((technology) => (
          <span
            key={technology}
            className="rounded-lg border border-white/[0.08] bg-white/[0.025] px-3 py-2.5 text-xs font-medium text-gray-300 transition-all duration-300 hover:border-[#b5f36b]/40 hover:text-[#b5f36b]"
          >
            {technology}
          </span>
        ))}
      </div>
    </section>

    {/* IMPLEMENTATION STATUS */}
    <section className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 sm:p-8">
      <div className="mb-6 flex items-center gap-3">
        <CheckCircle2 size={20} className="text-[#b5f36b]" />

        <h2 className="text-xl font-semibold text-white">
          Implementation Status
        </h2>
      </div>

      <div className="mb-5 inline-flex rounded-full border border-[#b5f36b]/20 bg-[#b5f36b]/[0.06] px-3 py-1.5">
        <span className="text-xs font-medium text-[#b5f36b]">
          {project.status}
        </span>
      </div>

      <ul className="space-y-4">
        {project.currentStatus.map((item) => (
          <li
            key={item}
            className="flex items-start gap-3 text-sm leading-7 text-gray-400"
          >
            <CheckCircle2
              size={16}
              className="mt-1 shrink-0 text-[#b5f36b]"
            />

            {item}
          </li>
        ))}
      </ul>
    </section>

  </div>

  {/* CHALLENGES AND LIMITATIONS */}
  <section className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 sm:p-8">
    <h2 className="mb-5 text-xl font-semibold text-white">
      Challenges and Limitations
    </h2>

    <ul className="space-y-4">
      {project.limitations.map((item) => (
        <li
          key={item}
          className="flex items-start gap-3 text-sm leading-7 text-gray-400"
        >
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gray-500" />
          {item}
        </li>
      ))}
    </ul>
  </section>

  {/* RETURN TO PROJECTS */}
  <div className="flex justify-start pt-3">
    <Link
      href="/#projects"
      className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.025] px-5 py-3 text-sm font-medium text-gray-300 transition-all duration-300 hover:border-[#b5f36b]/40 hover:text-[#b5f36b]"
    >
      <ArrowLeft size={16} />
      Explore other projects
    </Link>
      </div>
  {/* Closes the Return to Projects container */}

  </div>
  {/* Closes the Case Study Content container */}

  </div>
  {/* Closes the main container-main wrapper */}

</main>
  );
}