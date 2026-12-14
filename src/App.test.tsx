import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import App from './App';

// Only the fields the app reads; the mocked response is plain JSON, so it
// doesn't need to match the full User type.
const users = [
  {
    id: 1,
    name: 'Leanne Graham',
    address: {
      street: 'Kulas Light',
      suite: 'Apt. 556',
      zipcode: '92998-3874',
    },
  },
  {
    id: 6,
    name: 'Mrs. Dennis Schulist',
    address: {
      street: 'Norberto Crossing',
      suite: 'Apt. 950',
      zipcode: '23505-1337',
    },
  },
  {
    id: 3,
    name: 'Clementine Bauch',
    address: {
      street: 'Douglas Extension',
      suite: 'Suite 847',
      zipcode: '59590-4157',
    },
  },
];

function mockFetch(response: Response) {
  vi.spyOn(globalThis, 'fetch').mockResolvedValue(response);
}

describe('App', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('lists suggestions sorted by last name', async () => {
    mockFetch(new Response(JSON.stringify(users)));
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('combobox', { name: 'Name' }));
    const options = await screen.findAllByRole('option');

    expect(options.map((option) => option.textContent)).toEqual([
      'Bauch, Clementine',
      'Graham, Leanne',
      'Schulist, Dennis (Mrs.)',
    ]);
  });

  it("shows the selected user's name and address", async () => {
    mockFetch(new Response(JSON.stringify(users)));
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByRole('combobox', { name: 'Name' }), 'Schu');
    await user.click(
      await screen.findByRole('option', { name: 'Schulist, Dennis (Mrs.)' }),
    );

    const card = screen.getByRole('heading', {
      name: 'Schulist, Dennis (Mrs.)',
    }).parentElement!;
    expect(within(card).getByText('Norberto Crossing')).toBeInTheDocument();
    expect(within(card).getByText('Apt. 950')).toBeInTheDocument();
    expect(within(card).getByText('23505-1337')).toBeInTheDocument();
  });

  it('shows an error message when the users fail to load', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    mockFetch(new Response('', { status: 500 }));
    render(<App />);

    expect(
      await screen.findByText("Couldn't load people. Please try again later."),
    ).toBeInTheDocument();
  });
});
