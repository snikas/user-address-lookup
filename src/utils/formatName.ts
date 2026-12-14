import type { NameParts } from './parseName';

export default function formatName({
  title = '',
  first,
  last,
  suffix = '',
}: NameParts): string {
  const titleString = title ? ` (${title})` : title;
  const suffixString = suffix ? ` ${suffix}` : suffix;
  
  return `${last}${suffixString}, ${first}${titleString}`;
}
