export interface TeamMember {
  name: string;
  role: string;
  initials: string;
}

export const team: TeamMember[] = [
  { name: "Waqar Amjad", role: "CEO", initials: "WA" },
  { name: "Kinza Amjad", role: "Co-CEO", initials: "KA" },
  { name: "Omar Siddiqui", role: "Creative Director", initials: "OS" },
  { name: "Areeba Noor", role: "SEO Specialist", initials: "AN" },
  { name: "Talha Rasheed", role: "Web Developer", initials: "TR" },
  { name: "Mahnoor Ali", role: "Content Strategist", initials: "MA" },
];
