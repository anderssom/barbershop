import { MapPinIcon } from "lucide-react";

const AddressLink = ({ address }: { address: string }) => (
  <a
    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`}
    target="_blank"
    rel="noreferrer"
    className="inline-flex items-center gap-2 text-sm underline-offset-4 hover:underline"
  >
    <MapPinIcon className="text-primary shrink-0" size={18} aria-hidden />
    {address}
    <span className="sr-only">(abre o Google Maps em outra aba)</span>
  </a>
);

export default AddressLink;
