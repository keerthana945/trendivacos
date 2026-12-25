const configuredApiUrl = import.meta.env.VITE_API_URL?.replace(/\/$/, '');

/**
 * Uses Vite's local /api proxy during development and the deployed API in production.
 */
export const apiUrl = (path: string) => `${configuredApiUrl ?? ''}${path}`;

/** Public Vite assets must be relative to the deployed app's base path. */
export const missingProductImage = import.meta.env.BASE_URL + 'assets/images/photo-unavailable.svg';
export const productImageUrl = (image?: string) => {
  const path = image?.trim();
  if (!path || /^[A-Za-z]:\\\\/.test(path)) return missingProductImage;
  if (path.startsWith('/assets/')) return import.meta.env.BASE_URL + path.slice(1);
  return path;
};
export const productImages = (images: string[] = []) => images
  .filter(image => image && !image.includes('OIP.Wg4U1a2820sgotFe_MdMDgHaEK') && !image.includes('photo-1570194065650-d99fb4abbd90'))
  .map(productImageUrl);
export const productImageError = (event: { currentTarget: HTMLImageElement }) => {
  if (event.currentTarget.getAttribute('src') !== missingProductImage) event.currentTarget.src = missingProductImage;
};
