interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const member: CohortMember = {
  name: "Kuchi Madi",
  location: "Nakuru, Kenya",
  goals: [
    "Become a skilled full-stack software engineer",
    "Build useful, real-world applications",
    "Collaborate with other developers and contribute to open-source projects",
  ],
  githubUrl: "https://github.com/kuchimadhi",
};

function introduce(member: CohortMember): string {
  return `Hi, my name is ${member.name} from ${member.location}, and my goals are to ${member.goals.join(", ")}.`;
}

console.log(introduce(member));
