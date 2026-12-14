export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: {
      lat: string;
      lng: string;
    };
  };
  phone: string;
  website: string;
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
}

export default async function getUsers(signal?: AbortSignal): Promise<User[]> {
  const url = 'https://jsonplaceholder.typicode.com/users';

  try {
    const response = await fetch(url, { signal });
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const result: User[] = await response.json();

    return result;
  } catch (error) {
    // A cancelled request isn't a real error, so don't log it
    if (!signal?.aborted) {
      console.error(error instanceof Error ? error.message : error);
    }
    throw error;
  }
}
