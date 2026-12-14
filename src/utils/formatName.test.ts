import { describe, expect, it } from 'vitest';
import formatName from './formatName';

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
});
