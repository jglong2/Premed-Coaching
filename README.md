# Premed Coaching — Malena Long

A responsive, single-page website promoting **Malena Long's pre-med coaching and mentoring services**. Built with semantic HTML and vanilla JavaScript, it presents her profile, credentials, and coaching offerings to prospective medical school applicants.

> **Status:** Initialized — planning has not started yet. No site code exists yet; this repository currently holds the project scaffolding and the AI-assisted development workflow configuration.

## About the Coach

| Credential | Detail |
|---|---|
| Undergraduate GPA | 3.975 |
| MCAT | 504 |

## Planned Services Highlighted on the Site

- **MCAT strategy** — study planning, test-taking approach, and score improvement
- **Application coaching** — personal statement, school list, and primary/secondary applications
- **Interview prep** — traditional and MMI interview practice and feedback

## Tech Stack

- Semantic HTML5
- CSS (responsive, mobile-first)
- Vanilla JavaScript (no framework)

## Project Structure

```
PremedCoaching/
├── src/                 # Website source code (created during implementation)
├── artifacts/           # Planning and design documents
│   ├── exploration/     # Research, feasibility, domain analysis
│   ├── planning/        # Product brief, PRD
│   ├── design/          # Architecture, UX, ADRs (design/decisions/)
│   ├── implementation/  # Stories, sprint status
│   ├── reviews/         # Code reviews, retrospectives
│   └── context/         # Project context, decision log
├── overrides/           # Custom agent overrides
├── .claude/             # Claude Code agents, rules, and hooks
├── CLAUDE.md            # Project instructions for Claude Code
├── project.yaml         # Project phase/status tracking
└── swarm.yaml           # BMAD Swarm configuration
```

## Development Workflow

This project is developed with BMAD Swarm on top of Claude Code, which coordinates specialized AI agents (strategist, architect, developer, reviewer, QA, and others) through these phases:

1. **Ideation** — brainstorming and concept refinement
2. **Exploration** — research and feasibility
3. **Definition** — product brief and PRD *(requires human approval)*
4. **Design** — architecture and UX *(requires human approval)*
5. **Implementation** — stories, test-driven development, adversarial code review
6. **Delivery** — final validation and handoff

Quality standards:

- All code must have tests (TDD workflow).
- All code must pass adversarial review before merge.
- The PRD and architecture require human approval before downstream work begins.

To start the workflow:

```bash
bmad-swarm start
```

To regenerate the generated config after changing `swarm.yaml`:

```bash
bmad-swarm update
```

## Running the Site Locally

Once the site exists in `src/`, it can be served with any static file server, for example:

```bash
npx serve src
```

or simply open `src/index.html` in a browser.

## License

All rights reserved. Content and branding belong to Malena Long.
