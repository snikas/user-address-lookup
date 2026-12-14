import type { UserOption } from './TypeAhead';

export default function AddressCard({
  label,
  address: { street, suite, zipcode },
}: UserOption) {
  return (
    <div>
      <div>{label}</div>
      <div>{street}</div>
      <div>{suite}</div>
      <div>{zipcode}</div>
    </div>
  );
}
