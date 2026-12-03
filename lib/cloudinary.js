// Cloudinary image URL helpers. Kept separate from lib/site.js so content files can import it without cycles.
const CLOUD = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || 'dif6u5314';

export const CLD_BASE = `https://res.cloudinary.com/${CLOUD}/image/upload`;

// Brand imagery lives in the `smartvings/` folder. Next/Image resizes again per breakpoint.
export function cld(id, width = 1200) {
  return `${CLD_BASE}/c_limit,w_${width},q_auto:good/smartvings/${id}`;
}
