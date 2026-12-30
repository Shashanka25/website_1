/** A free-to-use photo from Unsplash. next/image resizes it for each screen. */
export const photo = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=2000&q=80`;
