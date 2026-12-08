/** Widths of the WebP files in public/tiles/. Shared by next.config, the image loader and scripts/build-images.ts. */
export const IMAGE_WIDTHS = [320, 480, 640, 960, 1280, 1920];

/** Widths generated for a photo: those below the original plus one step holding the original size (no upscaled copies). */
export const widthsFor = (original) => {
  const i = IMAGE_WIDTHS.findIndex((w) => w >= original);
  return i === -1 ? IMAGE_WIDTHS : IMAGE_WIDTHS.slice(0, i + 1);
};
