import Link from 'next/link'
import { PageMain } from '@/components/ui/page-main'
import { SectionHeading } from '@/components/ui/section-heading'
import { profile } from '@/content/profile'

export { metadata } from './metadata'

// Timeline data
const experience = [
  {
    role: 'SAP Solution Architect & Lead Developer',
    company: 'Netze BW GmbH',
    period: 'Dec 2024 - Present',
    description:
      'Shaping the target architecture and development standards (Clean Core, API-first, event-driven integration) for the SAP landscape. Leading the Clean Core initiative and contributing to cross-team architecture governance. Building the ABAP AI Factory, an inner-source dark factory framework for agent-driven ABAP development, shipped as a Claude Code plugin.',
  },
  {
    role: 'Senior Software Engineer',
    company: 'Netze BW GmbH',
    period: 'Aug 2023 - Dec 2024',
    description: 'SAP S/4HANA and SAP BTP development. Driving cloud transformation projects.',
  },
  {
    role: 'Senior Software Engineer',
    company: 'BTC - Business Technology Consulting AG',
    period: 'Apr 2023 - Jul 2023',
    description: 'Solution architecture and development for SAP Fiori projects on S/4HANA and BTP.',
  },
  {
    role: 'Software Engineer',
    company: 'BTC - Business Technology Consulting AG',
    period: 'Jun 2020 - Apr 2023',
    description:
      'Technical consulting and solution architecture for SAP Fiori projects. Development of Cloud and On-Premise apps (S/4HANA, BTP). Fiori Launchpad configuration and SAP Gateway integration.',
  },
  {
    role: 'SAP Developer & Team Lead Backend',
    company: 'ZEIT GmbH & Co. KG',
    period: 'Apr 2016 - Jan 2020',
    description:
      'Coordinating ABAP development. Training and support for SAP UI5 frontend development. System administration for SAP Dev systems in the cloud (AWS).',
  },
  {
    role: 'SAP Consultant (Freelance)',
    company: 'Freelancer',
    period: 'Mar 2015 - Mar 2016',
    description: 'Consulting and software development in the SAP environment for the energy sector.',
  },
  {
    role: 'Student Internship',
    company: 'abat',
    period: 'Aug 2014 - Feb 2015',
    description: 'Prototypical implementation of SAP UI5 applications and analysis of efficient UI object usage.',
  },
]

const education = [
  {
    devgree: 'Master of Science (M.Sc.)',
    field: 'Business Informatics',
    school: 'Carl von Ossietzky University Oldenburg',
    period: '2015 - 2019',
    description: 'Thesis on batch traceability in the meat processing industry.',
  },
  {
    devgree: 'Bachelor of Science (B.Sc.)',
    field: 'Business Informatics',
    school: 'Jade University of Applied Sciences',
    period: '2011 - 2015',
    description:
      'Focus on workflow management and business intelligence. Thesis on SAP UI5 prototyping and efficient UI object usage.',
  },
]

const principles = [
  {
    name: 'Clean Core',
    text: 'Standard and custom code stay apart. Extensions use released APIs, on stack with RAP on S/4HANA or side by side on BTP.',
  },
  {
    name: 'Agent-first delivery',
    text: 'AI agents write most of the code. Codebases, tests and evals are shaped so that quality holds anyway.',
  },
  {
    name: 'Docs as code',
    text: 'Decisions are written down where they happen, with arc42 light and ADRs next to the code.',
  },
  {
    name: 'Automated quality gates',
    text: 'Linting, tests and static analysis run in CI, not in someone’s memory.',
  },
  {
    name: 'User centricity',
    text: 'Fiori guidelines exist for a reason. Consistent UX lowers training cost and raises adoption.',
  },
]

const community = [
  { label: 'Guild', value: 'Member of the SAP guild at Netze BW since it was founded in December 2023' },
  { label: 'Community', value: 'SAP Community member, Devtoberfest finalist 2021' },
  {
    label: 'Highlights',
    value: 'SAP Community Fan 2022, Open Documentation Initiative contributor, SAP TechEd 2020–2022',
  },
]

export default function AboutPage() {
  return (
    <PageMain>
      <section className="flex max-w-[720px] flex-col gap-4 text-[16px] leading-relaxed">
        <h1 className="text-[34px] leading-tight font-semibold tracking-tight">About</h1>
        <p>
          I have worked with SAP for twelve years, from ABAP and UI5 to CAP, RAP and SAP BTP. Today I spend less time
          building single applications and more time on the decisions around them: the target architecture, the Clean
          Core rules, and the development standards a whole landscape is built on.
        </p>
        <p>
          How the code gets written has changed. I build with AI agents, and at Netze BW I built the ABAP AI Factory, an
          inner-source dark factory framework for agent-driven ABAP development. What used to be developer experience is
          now about agents: codebases, tests and evals have to be shaped so that quality holds when agents write the
          code. Writing code matters less, checking it matters more.
        </p>
        <p>
          I prefer pragmatic answers to fashionable ones. Software in large companies has to be robust and maintainable
          for years, so I care about clear boundaries, documentation that lives with the code, and quality gates that
          run automatically.
        </p>
        <p>
          Outside of work I build open-source tooling for the same goal:{' '}
          <Link href="/work/kirigami-abap-linter" className="text-primary hover:underline">
            kirigami
          </Link>{' '}
          and{' '}
          <Link href="/work/origami-abap-formatter" className="text-primary hover:underline">
            origami
          </Link>{' '}
          bring fast linting and formatting to ABAP and CDS, so standards are checked by machines instead of in code
          reviews.
        </p>
      </section>

      <section>
        <SectionHeading title="Experience" meta="Period · Role · Company" />
        <ul>
          {experience.map((item) => (
            <li
              key={`${item.role}-${item.period}`}
              className="border-border grid grid-cols-1 items-baseline gap-x-4 gap-y-1 border-b py-3.5 text-[15px] md:grid-cols-[150px_minmax(0,2fr)_minmax(0,1fr)]"
            >
              <span className="text-muted-foreground font-mono text-[13px]">{item.period}</span>
              <span className="flex flex-col gap-1">
                <span className="font-medium">{item.role}</span>
                <span className="text-muted-foreground text-sm leading-normal">{item.description}</span>
              </span>
              <span className="text-muted-foreground">{item.company}</span>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <SectionHeading title="How I work" />
        <ul className="grid grid-cols-1 gap-x-8 sm:grid-cols-2">
          {principles.map((p) => (
            <li key={p.name} className="border-border flex flex-col gap-1 border-b py-4">
              <span className="font-medium">{p.name}</span>
              <span className="text-muted-foreground text-sm leading-normal">{p.text}</span>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <SectionHeading title="Community and education" />
        <dl className="grid grid-cols-1 gap-x-4 text-[15px] sm:grid-cols-[150px_minmax(0,1fr)]">
          {community.map((c) => (
            <div key={c.label} className="border-border contents">
              <dt className="text-muted-foreground pt-3.5 font-mono text-[13px] sm:border-b sm:pb-3.5">{c.label}</dt>
              <dd className="border-border border-b pb-3.5 sm:pt-3.5">{c.value}</dd>
            </div>
          ))}
          {education.map((e) => (
            <div key={e.devgree} className="contents">
              <dt className="text-muted-foreground border-border pt-3.5 font-mono text-[13px] sm:border-b sm:pb-3.5">
                {e.period}
              </dt>
              <dd className="border-border border-b pb-3.5 sm:pt-3.5">
                {e.devgree}, {e.field}, {e.school}
              </dd>
            </div>
          ))}
        </dl>
        <a
          href={profile.socials.community}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary mt-4 inline-block text-sm hover:underline"
        >
          SAP Community profile ↗
        </a>
      </section>
    </PageMain>
  )
}
