// Single source of truth for the CV.
//
// The CV comes first and the site follows it. It is the document that gets
// read when someone decides whether to call, so it's written as a CV: how I
// thought and led, not a list of what I built. The site is where someone goes
// digging after that, and the case studies carry the detail.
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
  /** Exact months for the homepage timeline, when `start` and `end` are
   *  shown as bare years on purpose. A bare year would draw the bar to the
   *  end of that year, past the start of the next role. */
  timeline?: { start: string; end: string };
  /** One line on what the job was. Optional: older roles can go without. */
  summary?: string;
  /** What I did there. Lead with outcomes, three to seven lines. */
  points: string[];
  /** The same points under headings, for a role with enough of them that a
   *  reader needs telling what each run of bullets shows. When it's set,
   *  `points` is these flattened, for anything that wants a plain list. */
  groups?: { title: string; points: string[] }[];
  stack: string[];
}

/** A personal project as the CV puts it: what it shows, in one line. The
 *  name, the case study and the code link come from the work entry. */
export interface CvProject {
  slug: string;
  line: string;
}

/** The current role's bullets, under headings that follow Niamh's review:
 *  claim the lead, one example beyond the brief, decisions with the reason
 *  for each, and where AI is and isn't used. Twelve bullets, no more: the
 *  site's case study has the rest (Heartbeat, live chat, the migration).
 *  The wording was settled in the PDF (VectorCraft, v14, 2026-12-01) and
 *  ported here: change it in both or neither.
 *
 *  Plain sentences, the way you'd tell a colleague. Each starts with what I
 *  did and ends on a fact. No colon reveals, no "rather than", no three-part
 *  flourishes: those are the rhythms that make a CV read machine-written. */
const bigIdea = [
  {
    title: "Leading the project",
    points: [
      "Led the platform's rebuild as its primary developer: one Laravel, React and TypeScript app for students, teachers, mentors, partner companies and programme staff. Launched in August 2026, eight months from first commit, and as of December 2026 used by about 1,100 students, 57 teachers and 110 mentors from 14 partner companies, in 33 secondary schools across Ireland. Own its architecture, data model and deployment.",
      "Technical lead for the platform's Pobal-funded external teams: a development firm, a design agency and its front-end contractor. Set their technical direction and the coding standards they worked to, reviewed everything they delivered, and made the final technical calls. Worked through each design with the agency and took their suggestions on board.",
      "Built the CI pipeline that lets other developers ship safely. About 1,200 tests run in GitHub Actions on every pull request, and the build fails if a new admin page has no permission rule.",
      "Author technical specifications for developers and designers, and technical reporting for the board. Train staff and users on the platform, and am developing SOPs for independent operation.",
      "Worked through features and requirements with teachers and programme staff, starting from their pain points, such as classroom dynamics and student engagement.",
      "Inherited the legacy WordPress platform, built by others and heavily reliant on ACF, and kept it live until the rebuild launched. Removed plugin bloat, added features users needed, and hardened it after a security incident. Cut issue reports by about 92% and page navigation times by about 15%.",
    ],
  },
  {
    title: "Beyond the brief",
    points: [
      "Built ticketing into the platform on my own initiative, as staff wouldn't adopt another paid tool. It replaced issue reports scattered across email, Google Chat and Monday.com with one tracked intake queue, ready for external developers.",
      "Expanded a brief to fix the programme's email into a self-service mail engine with scheduled and batched sends. The legacy WordPress mail had poor deliverability, and every change required a developer.",
    ],
  },
  {
    title: "Decisions",
    points: [
      "Designed out student accounts entirely. Teams join through a teacher-controlled, rotatable link, minimising the data held on children, and external developers work only on anonymised data.",
      "Scoped the launch to what schools needed in August and deferred a second programme to protect a fixed teacher-onboarding window.",
      "Architected the platform for multiple programmes, so Youthreach now runs on it without a rebuild.",
    ],
  },
  {
    title: "Responsible AI",
    points: [
      "Use Claude Code agents for code, tests, documentation and code review, with no access to student data. All AI output passes the test suite and personal review before merge.",
    ],
  },
];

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
  updated: "2026-12-08",

  /** The line under the name on paper: title, what I do, where. */
  headline: "Lead Developer · Full-stack web platforms, from scoping to live · Ireland",

  /** Where the generated PDF lives, relative to the site root. */
  pdf: "/dylan-collins-cv.pdf",

  /** One paragraph, the length a recruiter reads in full: what I work on,
      what I own and decide on the current platform, who I explain it to, and
      how I use AI. No "I" or "my": the CV's profile convention. The role's
      own section tells the rest. */
  summary: [
    "Lead developer working across web platforms, Linux infrastructure and native desktop apps. Led the build of The B!G Idea's award-winning education platform, owning its architecture and delivery, and leading the external teams that worked on it. Set technical direction, own release scope, and decide the platform's approach to data minimisation. Translate technical work for staff, schools and the board. Use Claude Code agents daily for code, tests and review, and local models where data must stay private, with all output reviewed before merge. Built open-source Rust tools for the Linux desktop.",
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
        "An all-Ireland charity running a creative thinking programme in secondary schools.",
      groups: bigIdea,
      points: bigIdea.flatMap((g) => g.points),
      stack: ["Laravel", "PHP", "React", "TypeScript", "Inertia", "PostgreSQL", "Redis", "Tailwind", "WordPress"],
    },
    {
      title: "Freelance Web Developer and Sysadmin",
      org: "Self-employed",
      location: "Remote",
      start: "2014",
      end: "2024",
      timeline: { start: "Sep 2014", end: "Jun 2024" },
      summary: "Project-based work alongside other jobs and study, mostly from 2020 onwards.",
      points: [
        "Ran client projects end to end as sole contractor, covering client relationships, project management and delivery.",
        "Delivered a branded booking and management portal for a hotel chain, along with client websites and command-line tools that automated internal workflows.",
        "Migrated client infrastructure to AWS, and administered the underlying Linux and Windows servers.",
      ],
      stack: ["Node.js", "PHP", "Docker", "AWS", "Linux", "Bash"],
    },
    {
      title: "Web Services Admin and IT Support",
      org: "Panoptic IT Solutions",
      location: "Ireland",
      start: "Jun 2018",
      end: "Sep 2020",
      points: [
        "Scoped and quoted about 35 client websites (shops, booking and brochure sites), then coordinated the designers and developers who delivered them.",
      ],
      stack: [],
    },
  ] as Role[],

  /** Newest first. The hero shows the first one. */
  awards: [
    {
      name: "Tech 4 Good Service Award",
      event: "Technology Ireland Industry Awards",
      year: "2026",
      detail:
        "Won by The B!G Idea's education platform.",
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
      school: "SETU Waterford",
      start: "2022",
      end: "2025",
      detail:
        "A computing degree combining software development with creative media and UX design.",
    },
  ] as Study[],

  /** Grouped, most-used first within each group. Only what I'd happily be
      questioned on in an interview, and each one shown in use somewhere on the
      CV: a skill with nothing behind it comes off. `plain` rows
      are ways of working, not tools, so they're set in the body font: the
      code font is for the names of real software. */
  skills: [
    { group: "Leadership", plain: true, items: ["Scoping and prioritisation", "Supplier and contractor management", "Technical direction"] },
    { group: "Languages", items: ["TypeScript", "JavaScript", "PHP", "SQL", "Rust", "Bash"] },
    { group: "Front-end", items: ["React", "Inertia", "Tailwind CSS"] },
    { group: "Back-end", items: ["Laravel", "Node.js", "WordPress"] },
    { group: "Data", items: ["PostgreSQL", "MySQL", "Redis"] },
    { group: "Infrastructure", items: ["Linux", "Docker", "AWS", "GitHub Actions"] },
    { group: "Practices", plain: true, items: ["CI/CD", "Automated testing", "Code review", "Data modelling", "Technical documentation", "Safeguarding", "Security hardening"] },
    { group: "AI", items: ["Claude Code", "Claude API", "Ollama and local models"] },
  ],

  /** Personal projects, in this order, each as one line on what it shows.
      The B!G Idea platform isn't here: it's the first role. */
  projects: [
    { slug: "sift", line: "AI ticket triage with three Claude models, in Laravel, React and Postgres. Sonnet follows urgent tickets through errors, blame and diffs to the faulty line of code. On unseen tickets it sorted 75 to 88% fully correctly, against 8 to 47% for keyword rules." },
    { slug: "cosmic-ext-control-center", line: "A control centre for the COSMIC desktop, written in Rust and packaged for Arch, Debian and Fedora. Six releases in five weeks, driven largely by user-reported issues." },
    { slug: "cosmic-toys", line: "A PowerToys-style toolbox for COSMIC, in Rust. Began as a colour picker to fill a gap in the desktop." },
    { slug: "shot-in-the-dark", line: "Renames screenshots using a vision model on my own GPU, so the images never leave my machine." },
    { slug: "bootleg", line: "A custom streaming stack: OBS overlays, Twitch and Discord bots, and a native OBS plugin in C++ and Qt. Built in twelve days and in active use." },
  ] as CvProject[],

  /** One line, as it would read on paper. */
  interests: "3D printing, PC building, walking, cooking, travel, and Japanese history.",
};

export type Cv = typeof cv;
