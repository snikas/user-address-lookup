import { describe, expect, it } from 'vitest';
import formatName from './formatName';
import parseName from './parseName';

describe('formatName', () => {
  it('formats all name parts', () => {
    expect(
      formatName({
        title: 'Mr.',
        first: 'Dennis',
        last: 'Schulist',
        suffix: 'Jr.',
      }),
    ).toEqual('Schulist Jr., Dennis (Mr.)');
  });

  it('formats with no suffix', () => {
    expect(
      formatName({
        title: 'Mr.',
        first: 'Dennis',
        last: 'Schulist',
      }),
    ).toEqual('Schulist, Dennis (Mr.)');
  });

  it('formats with just names', () => {
    expect(
      formatName({
        first: 'Dennis',
        last: 'Schulist',
      }),
    ).toEqual('Schulist, Dennis');
  });

  it('formats a multi-word last name', () => {
    expect(
      formatName({
        title: 'Mr.',
        first: 'James',
        last: 'Von Doe',
        suffix: 'III',
      }),
    ).toEqual('Von Doe III, James (Mr.)');
  });
});

// The examples from the assessment, run through parseName and formatName together
describe('parseName + formatName', () => {
  it.each([
    ['Jane Doe', 'Doe, Jane'],
    ['Mr. John Doe Jr.', 'Doe Jr., John (Mr.)'],
    ['Mr. James Von Doe III', 'Von Doe III, James (Mr.)'],
  ])('formats "%s" as "%s"', (name, expected) => {
    expect(formatName(parseName(name))).toEqual(expected);
  });
});
