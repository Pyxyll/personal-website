// Single source of truth for the CV.
//
// /cv/ renders from this, the homepage's experience strip reads the first few
// roles from it, and `npm run cv:pdf` prints /cv/ to public/dylan-collins-cv.pdf.
// So the web CV and the PDF cannot drift apart: edit here, run the script,
// commit both.
//
// Keep it to what belongs on a public page. No phone number, no home address.

export interface Role {
  title: string;
  org: string;
  orgUrl?: string;
  location: string;
  /** Free text, as it should read: "Jul 2024". */
  start: string;
  /** "Present" for the current role. */
  end: string;
  /** One line on what the job was. Optional: older roles can go without. */
  summary?: string;
  /** What I did there. Lead with outcomes, three to seven lines. */
  points: string[];
  stack: string[];
}

export interface Award {
  name: string;
  /** The event or body that gave it. */
  event: string;
  year: string;
  /** What it was for and where I come into it, as it should read. Keep it
   *  exact: the award went to the organisation's platform, not to me. */
  detail: string;
  /** Where to read more, usually the matching case study. */
  href?: string;
  /** Independent confirmation: a published list of the winners. */
  source?: { label: string; href: string };
}

export interface Study {
  award: string;
  /** Its NFQ level, shown beside the name. A Level 7 degree is graded
   *  Distinction, Merit or Pass; "honours" and "1.1" belong to Level 8, so
   *  never describe this one that way. */
  level?: string;
  /** The classification awarded. */
  result?: string;
  school: string;
  start: string;
  end: string;
  detail?: string;
}

export const cv = {
  /** Shown as "Updated" on /cv/. Bump it when the content changes. */
  updated: "2026-11-30",

  /** Where the generated PDF lives, relative to the site root. */
  pdf: "/dylan-collins-cv.pdf",

  /** Three short paragraphs. The first is the one a recruiter reads: what I
      lead and what came of it. The second is the other half of the job,
      with the evidence. The third is how I use AI, and where I trained.
      No adjectives about myself; the examples carry it. */
  summary: [
    "Lead full-stack developer with more than ten years of building software, from servers to native desktop apps. I lead The B!G Idea's education platform: I took it from first commit to live in schools across Ireland in eight months, wrote most of it, and managed the three outside suppliers who worked on it. It won the Tech 4 Good Service Award in November 2026.",
    "Good code is half the job. The other half is finding out what people need, which isn't always what they ask for, and seeing what the whole thing needs before anyone asks. It's why students on the platform have no accounts, and why it has a ticketing system nobody asked for.",
    "I use AI agents every day, for code, tests, documentation and reviews, and I'm the gate: nothing merges until the tests pass and I've reviewed it. BSc (Level 7) in Multimedia Applications Development from SETU Waterford, with Distinction.",
  ],

  experience: [
    {
      title: "Lead Developer",
      org: "The B!G Idea",
      orgUrl: "https://thebigidea.ie",
      location: "Ireland",
      start: "Jun 2024",
      end: "Present",
      summary:
        "An all-Ireland education charity whose programme runs in secondary schools. I lead the platform that students, teachers and industry mentors use to take part.",
      /* Leadership first, then the decisions and why, then what I built that
         nobody asked for, then how it's kept safe. Others worked on it too:
         "led" and "wrote most of it", never "sole" or "built it alone". */
      points: [
        "Led the platform's rebuild from first commit to live in schools in eight months (August 2026): one Laravel, React and TypeScript app for five kinds of user. Own its architecture, data model and deployment, and wrote most of the code.",
        "Managed three outside suppliers directly: a design agency, its front-end contractor, and a development firm whose developers took tickets I assigned to spread the load. Wrote the conventions they worked from, reviewed what came in, and reworked the contractor's components into the platform's own library and colour system.",
        "Decided students would have no accounts: teams work from a link their teacher can rotate, so the platform holds far less data on under-18s. Took it through an independent GDPR and safeguarding readiness review.",
        "Asked to fix the programme's long-running email problems, built a mail engine rather than patching templates: date-keyed and batched sends on Redis queues, with templates staff edit without a developer.",
        "Built a ticketing system nobody had asked for. Issues used to reach me secondhand, by email, Google Chat and Monday.com; now users log them on the platform, and staff log theirs there or straight from Google Chat.",
        "Came up with Heartbeat, the first real system for reading the health of a programme cycle, added real-time team chat and presence over WebSockets to keep students engaged, and connected the platform to Monday.com over its GraphQL API.",
        "Scoped the launch to what schools needed by August, cutting what could go, and kept the old WordPress platform running and improving meanwhile: about 15% faster, with issue reports down by about 92%.",
        "Built it to stay safe as it grows: about 1,200 tests on every pull request, a build that fails if an admin page has no permission rule, approval-gated deploys, and an anonymised copy of the data for outside developers.",
        "Use AI agents for code, tests, docs and reviews. I'm the gate: nothing merges without passing the tests and my review.",
        "Led the response to a security incident on the old platform, restoring service and hardening it against future attacks.",
      ],
      stack: ["Laravel", "PHP", "React", "TypeScript", "Inertia", "PostgreSQL", "Redis", "GraphQL", "Tailwind", "WordPress"],
    },
    {
      title: "Freelance Web Developer and Sysadmin",
      org: "Self-employed",
      location: "Remote",
      start: "Sep 2014",
      end: "Jun 2024",
      summary: "Client work alongside study and my other roles.",
      points: [
        "Built custom internal web applications and client websites, from the first conversation to launch.",
        "Created command-line tooling to automate internal workflows.",
        "Migrated client infrastructure to AWS, and maintained the Linux and Windows servers it ran on.",
        "Handled the client communication and the project management myself.",
      ],
      stack: ["Node.js", "PHP", "Docker", "AWS", "Linux", "Bash"],
    },
    {
      title: "College At Home Advisor",
      org: "Apple",
      location: "Remote",
      start: "Jul 2023",
      end: "Oct 2023",
      points: [
        "Remote technical support for iOS customers: more than 1,000 cases resolved, with 99% customer satisfaction.",
      ],
      stack: ["Technical support", "iOS"],
    },
    {
      title: "Web Services Admin and IT Support",
      org: "Panoptic IT Solutions",
      location: "Ireland",
      start: "Jun 2018",
      end: "Sep 2020",
      points: [
        "Owned web projects end to end: gathered client requirements, wrote proposals and quotes, and coordinated designers and developers through to delivery.",
        "Delivered about 35 websites (e-commerce, bookings and brochure sites) on time and within budget.",
        "Troubleshooting and technical support.",
      ],
      stack: ["Web development", "Documentation", "IT support"],
    },
  ] as Role[],

  /** Newest first. The hero shows the first one. */
  awards: [
    {
      name: "Tech 4 Good Service Award",
      event: "Technology Ireland Industry Awards",
      year: "2026",
      detail:
        "Won by The B!G Idea's education platform, which I lead.",
      href: "/work/learning-platform/",
      /* Technology Ireland's own winners page stops at 2025 so far; swap
         this for it once the 2026 list is up. */
      source: {
        label: "Reported by Silicon Republic",
        href: "https://www.siliconrepublic.com/innovation/fintech-clevercards-technology-ireland-industry-awards",
      },
    },
  ] as Award[],

  education: [
    {
      award: "BSc in Multimedia Applications Development",
      level: "Level 7",
      result: "Distinction",
      school: "South East Technological University, Waterford",
      start: "2022",
      end: "2025",
      detail:
        "A computing degree combining software development with creative media and UX design. Strongest modules: JavaScript (100%), Front-end Web Development (98%), UX Design (96%), Web Application Development (90%), System Administration (80%).",
    },
  ] as Study[],

  /** Grouped, most-used first within each group. Only what I'd happily be
      questioned on in an interview: if it isn't, it comes off. */
  skills: [
    { group: "Languages", items: ["TypeScript", "JavaScript", "PHP", "SQL", "Rust", "Bash"] },
    { group: "Front-end", items: ["React", "Inertia", "Astro", "Tailwind CSS", "three.js"] },
    { group: "Back-end", items: ["Laravel", "Node.js", "REST", "GraphQL", "WebSockets", "WordPress"] },
    { group: "Data", items: ["PostgreSQL", "MySQL", "Redis"] },
    { group: "Infrastructure", items: ["Linux", "Docker", "GitHub Actions", "nginx", "Coolify", "Cloudflare Workers"] },
    { group: "Practices", items: ["CI/CD", "Automated testing", "Data modelling", "Accessibility (WCAG)", "GDPR", "Security hardening"] },
    { group: "Leading", items: ["Supplier management", "Scoping and backlogs", "Requirements gathering", "Code review", "Onboarding and documentation", "Safeguarding by design"] },
    { group: "AI", items: ["Claude Code", "Agentic workflows", "MCP", "Ollama and local models"] },
  ],

  /** One line, as it would read on paper. */
  interests: "3D printing, PC building, walking, cooking, travel, and Japanese history.",
};

export type Cv = typeof cv;
