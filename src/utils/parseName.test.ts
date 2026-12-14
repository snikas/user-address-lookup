import { describe, expect, it } from 'vitest';
import parseName from './parseName';

describe('parseName', () => {
  it('separates all name parts', () => {
    expect(parseName('Mr. Dennis Schulist Jr.')).toEqual({
      title: 'Mr.',
      first: 'Dennis',
      last: 'Schulist',
      suffix: 'Jr.',
    });
  });

  it('parses a first and last name', () => {
    expect(parseName('Leanne Graham')).toEqual({
      first: 'Leanne',
      last: 'Graham',
    });
  });

  it('separates a leading title', () => {
    expect(parseName('Mrs. Dennis Schulist')).toEqual({
      title: 'Mrs.',
      first: 'Dennis',
      last: 'Schulist',
    });
  });

  it('separates a trailing suffix', () => {
    expect(parseName('Dennis Schulist V')).toEqual({
      first: 'Dennis',
      last: 'Schulist',
      suffix: 'V',
    });
  });

  it('accounts for multiple last names', () => {
    expect(parseName('Mr. James Von Doe III')).toEqual({
      title: 'Mr.',
      first: 'James',
      last: 'Von Doe',
      suffix: 'III',
    });
  });
});
