export interface NameParts {
  first: string;
  last: string;
  title?: string;
  suffix?: string;
}

const titles = ['Mr.', 'Mrs.', 'Ms.', 'Miss', 'Dr.'];
const suffixes = ['Jr.', 'Sr.', 'II', 'III', 'IV', 'V'];

export default function parseName(name: string): NameParts {
  let title, suffix;

  const nameParts = name.trim().split(/\s+/);

  if (titles.includes(nameParts[0])) {
    title = nameParts.shift();
  }

  const lastPart = nameParts.at(-1);

  if (lastPart && suffixes.includes(lastPart)) {
    suffix = nameParts.pop();
  }

  const first = nameParts[0];
  const last = nameParts[nameParts.length - 1];

  return {
    title,
    first,
    last,
    suffix,
  };
}
