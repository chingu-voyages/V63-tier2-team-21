const TEAM_MEMBERS = [
  {
    name: "Christelle Nemb",
    role: "Scrum Master",
    github: "https://github.com/pchristelle",
    linkedin: "https://www.linkedin.com/in/christelle-nemb/",
  },
  {
    name: "Suelen Roberto",
    role: " Product Owner",
    github: "https://github.com/robertosuelen",
    linkedin: "https://linkedin.com/in/suelen-silvapm",
  },
  {
    name: "Nandhini Ravichandran",
    role: "Web Developer",
    github: "https://github.com/Nandhini0123",
    linkedin: "https://www.linkedin.com/in/nan-ravi/",
  },
  {
    name: "Henrietta Dare",
    role: "Web Developer",
    github: "https://github.com/Henrietta-Dare",
    linkedin: "https://www.linkedin.com/in/henrietta-dare/",
  },
  {
    name: "Sandra Barbosa",
    role: "Web Developer",
    github: "https://github.com/sandra395",
    linkedin: "https://www.linkedin.com/in/sandragbarbosa",
  },
];

export default function Footer({
  repoUrl = "https://github.com/chingu-voyages/V63-tier2-team-21",
  repoLabel = "GitHub Repository",
  members = TEAM_MEMBERS,
}) {
  return (
    <footer className="w-full border-t border-[#86BCDE]/60 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6 sm:py-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-base font-bold text-[#0F273F] sm:text-xl">
              About the Team
            </h2>
            <p className="mt-0.5 text-xs text-[#0F273F]/75 sm:text-sm">
              Built by Tier 2 Team 21 for Chingu.
            </p>
          </div>

          <a
            href={repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#065E98] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#2FA6B0] sm:w-auto"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              className="h-4 w-4 fill-current"
            >
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
            </svg>
            <span>{repoLabel}</span>
          </a>
        </div>

        <div className="mt-3 text-sm text-[#0F273F]/85 sm:mt-4 sm:flex sm:flex-wrap sm:gap-x-8 sm:gap-y-4">
          {members.map((member) => (
            <div
              key={member.name}
              className="flex items-baseline justify-start gap-2 border-b border-[#86BCDE]/30 py-1.5 last:border-b-0 sm:block sm:space-y-1 sm:border-b-0 sm:py-0"
            >
              <div className="flex min-w-0 flex-wrap items-baseline gap-x-1.5 sm:block">
                <p className="font-semibold text-[#0F273F]">{member.name}</p>
                {member.role && (
                  <p className="text-xs text-[#0F273F]/70 sm:text-sm">
                    {member.role.trim()}
                  </p>
                )}
              </div>

              {(member.github || member.linkedin) && (
                <div className="flex shrink-0 gap-2.5 text-xs font-medium sm:gap-3 sm:pt-0.5 sm:text-sm">
                  {member.github && (
                    <a
                      href={member.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#065E98] underline decoration-[#2FA6B0] underline-offset-2 transition-colors hover:text-[#0F273F]"
                    >
                      GitHub
                    </a>
                  )}
                  {member.linkedin && (
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#065E98] underline decoration-[#2FA6B0] underline-offset-2 transition-colors hover:text-[#0F273F]"
                    >
                      LinkedIn
                    </a>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-3 flex flex-col items-start justify-between gap-2 border-t border-gray-200 pt-3 text-sm text-gray-600 sm:mt-6 sm:flex-row sm:items-center sm:pt-4">
          <span>Built by Tier 2 Team 21</span>
          <span>EventFlow</span>
        </div>
      </div>
    </footer>
  );
}
