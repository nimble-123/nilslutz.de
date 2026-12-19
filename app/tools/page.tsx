import { PageMain } from '@/components/ui/page-main'
import { SectionHeading } from '@/components/ui/section-heading'

export { metadata } from './metadata'

const categories = [
  {
    title: 'Built by me',
    items: [
      {
        name: 'kirigami',
        description: 'Linter for ABAP and CDS with abaplint rules. CLI, VS Code, GitHub Action, SARIF and MCP (Rust)',
      },
      {
        name: 'origami',
        description: 'Formatter for ABAP and CDS that changes layout only and explains every line break (Rust)',
      },
      {
        name: 'Takt',
        description: 'Native menu bar time tracker, local-first, books straight into Azure DevOps (Swift)',
      },
      {
        name: 'skills-hub',
        description: 'One library for the skills, agents, commands and rules of every AI coding tool (Rust)',
      },
      {
        name: 'macos-hud',
        description: 'Terminal heads-up display for system load, Git workspaces, package updates and AI usage (Rust)',
      },
      {
        name: 'dotfiles',
        description: 'One command from a fresh Mac to my desk, managed with chezmoi',
      },
    ],
  },
  {
    title: 'AI-assisted Development',
    items: [
      {
        name: 'Claude Code',
        description: 'Agentic coding in the terminal and the IDE',
      },
      {
        name: 'Codex',
        description: 'OpenAI coding agent, for the terminal and the cloud',
      },
      {
        name: 'MCP servers',
        description: 'kirigami ships one, so agents check ABAP against the same rules as CI',
      },
    ],
  },
  {
    title: 'Hardware',
    items: [
      {
        name: 'Mac Mini 2024 (M4)',
        description: '16 GB RAM, 256 GB SSD - compact power for CAP/RAP development',
      },
      {
        name: 'Gigabyte M32U',
        description: '32" 4K Monitor - maximum workspace for code & debugging',
      },
      {
        name: 'Dell U2715H',
        description: '27" 1440p - secondary monitor for documentation & testing',
      },
      {
        name: 'Keychron K3 Pro (QWERTZ Mac)',
        description: 'Low-profile mechanical for extended coding sessions',
      },
      {
        name: 'Logitech G502 (Wired)',
        description: 'Precision & programmable buttons',
      },
      {
        name: 'Apple AirPods 3rd Gen',
        description: 'Wireless audio for meetings & focus time',
      },
    ],
  },
  {
    title: 'Development Environment',
    items: [
      {
        name: 'VS Code / BAS / Eclipse',
        description: 'Multi-IDE setup: VS Code (CAP), BAS (Cloud), Eclipse (ABAP/ADT)',
      },
      {
        name: 'Warp Terminal',
        description: 'Modern terminal with Starship prompt, Zsh & auto-suggestions',
      },
      {
        name: 'Starship Prompt',
        description: 'Custom config with Git status, Node version & time display',
      },
      {
        name: 'chezmoi',
        description: 'Dotfiles manager: one command from a fresh Mac to a working setup',
      },
      {
        name: 'Git + GitHub CLI',
        description: 'Version control & CI/CD integration',
      },
      {
        name: 'Docker Desktop',
        description: 'Containerized services & local SAP HANA',
      },
      {
        name: 'Terraform',
        description: 'Infrastructure as Code for BTP landscapes',
      },
    ],
  },
  {
    title: 'Editor Extensions',
    items: [
      {
        name: 'SAP CDS Language Support',
        description: 'Syntax highlighting & IntelliSense for CDS (VS Code/BAS)',
      },
      {
        name: 'SAP Fiori Tools',
        description: 'Application generator, guided development, XML toolkit',
      },
      {
        name: 'ESLint + Prettier',
        description: 'Code quality & formatting',
      },
      {
        name: 'GitLens',
        description: 'Git blame & history visualization',
      },
      {
        name: 'ABAP Development Tools (ADT)',
        description: 'Eclipse plugin for RAP & ABAP development',
      },
    ],
  },
  {
    title: 'SAP & Cloud Stack',
    items: [
      {
        name: 'SAP CAP',
        description: 'Backend framework for side-by-side extensions',
      },
      {
        name: 'SAP UI5 / Fiori Elements',
        description: 'Enterprise-grade frontend framework',
      },
      {
        name: 'SAP HANA Cloud',
        description: 'In-memory database for CAP persistence',
      },
      {
        name: 'SAP BTP Cloud Foundry',
        description: 'Deployment platform for side-by-side extensions',
      },
      {
        name: 'SAP Event Mesh',
        description: 'Event-driven architecture & integration',
      },
      {
        name: 'Connectivity & Destination Service',
        description: 'Secure on-premise connectivity via Cloud Connector',
      },
    ],
  },
  {
    title: 'Development Tools',
    items: [
      {
        name: 'Postman',
        description: 'API testing, documentation & collections',
      },
      {
        name: 'DBeaver',
        description: 'Universal database tool (SAP HANA, PostgreSQL, etc.)',
      },
      {
        name: 'draw.io (diagrams.net)',
        description: 'Architecture diagrams & flowcharts',
      },
      {
        name: 'Obsidian',
        description: 'Note-taking & knowledge management (docs as code)',
      },
    ],
  },
  {
    title: 'Productivity & Organization',
    items: [
      {
        name: 'Notion',
        description: 'Project management & team documentation',
      },
      {
        name: 'Obsidian',
        description: 'Personal knowledge management & Zettelkasten',
      },
      {
        name: 'Gifox',
        description: 'Lightweight GIF recording for demos & bug reports',
      },
      {
        name: 'Shottr',
        description: 'Screenshot tool with annotations & OCR',
      },
      {
        name: 'Maccy',
        description: 'Clipboard manager for macOS',
      },
    ],
  },
  {
    title: 'Tech Stack Preferences',
    items: [
      {
        name: 'TypeScript',
        description: 'Type safety is non-negotiable',
      },
      {
        name: 'Node.js (LTS)',
        description: 'Runtime for CAP backend services',
      },
      {
        name: 'npm',
        description: 'Default package manager (proven & stable)',
      },
      {
        name: 'ESLint + Husky',
        description: 'Pre-commit hooks for code quality',
      },
      {
        name: 'Jest',
        description: 'Unit & integration testing',
      },
      {
        name: 'GitHub Actions',
        description: 'CI/CD pipelines (build, test, deploy)',
      },
    ],
  },
]

export default function UsesPage() {
  return (
    <PageMain>
      <header className="flex max-w-2xl flex-col gap-3">
        <h1 className="text-[34px] leading-tight font-semibold tracking-tight">What I Use</h1>
        <p className="text-muted-foreground text-lg leading-relaxed">
          Hardware, software, and tools for SAP BTP development, including the ones I build myself.
        </p>
      </header>

      {categories.map((category) => (
        <section key={category.title}>
          <SectionHeading title={category.title} />
          <ul className="grid grid-cols-1 gap-x-8 sm:grid-cols-2">
            {category.items.map((item) => (
              <li key={item.name} className="border-border flex flex-col gap-1 border-b py-3.5">
                <span className="font-medium">{item.name}</span>
                <span className="text-muted-foreground text-sm leading-normal">{item.description}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <p className="text-muted-foreground text-sm">
        This list reflects my personal preferences. I update it when my setup changes.
      </p>
    </PageMain>
  )
}
