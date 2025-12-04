export const nameFormatter = (name: string) =>
  name
    .split(/[_\-.]/) // split on _ or - or .
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(" ");
