import type { ImageMetadata } from "astro";

/**
 * Process image source and return ImageMetadata if it's a local image
 * @param src - Image source (string path or ImageMetadata object)
 * @param postId - Optional post ID for content-relative paths
 * @returns Processed image (ImageMetadata, string URL, or null)
 */
export async function processImageSource(
  src: string | ImageMetadata | null | undefined,
  postId?: string
): Promise<ImageMetadata | string | null> {
  if (!src) {
    return null;
  }

  if (typeof src === "object") {
    return src;
  }

  if (src.startsWith("http://") || src.startsWith("https://")) {
    return src;
  }

  if (src.startsWith("/")) {
    return src;
  }

  if (src.startsWith("./")) {
    try {
      const images = import.meta.glob<ImageMetadata>(
        "/src/content/blog/**/*.{png,jpg,jpeg,gif,webp}",
        {
          import: "default",
        }
      );

      if (!postId) {
        console.warn(
          `Content-relative path "${src}" requires postId parameter`
        );
        return null;
      }

      const postDir = postId.includes("/")
        ? postId.substring(0, postId.lastIndexOf("/"))
        : postId.replace(/\.mdx?$/, "");

      const imagePath = `/src/content/blog/${postDir}/${src.replace("./", "")}`;

      if (images[imagePath]) {
        return await images[imagePath]();
      } else {
        console.warn(`Image not found: ${imagePath}`);
        console.warn("Available images:", Object.keys(images));
        return null;
      }
    } catch (error) {
      console.error(`Failed to import content image: ${src}`, error);
      return null;
    }
  }

  if (src.startsWith("assets/")) {
    try {
      const images = import.meta.glob<ImageMetadata>(
        "/src/assets/**/*.{png,jpg,jpeg,gif,webp}",
        {
          import: "default",
        }
      );

      const imagePath = `/src/${src}`;

      if (images[imagePath]) {
        return await images[imagePath]();
      } else {
        console.warn(`Asset image not found: ${imagePath}`);
        console.warn("Available assets:", Object.keys(images));
        return null;
      }
    } catch (error) {
      console.error(`Failed to import asset image: ${src}`, error);
      return null;
    }
  }

  if (!src.includes("/")) {
    try {
      const images = import.meta.glob<ImageMetadata>(
        "/src/assets/**/*.{png,jpg,jpeg,gif,webp}",
        {
          import: "default",
        }
      );

      const imagePath = `/src/assets/${src}`;

      if (images[imagePath]) {
        return await images[imagePath]();
      }
    } catch (error) {
      console.error(`Failed to import from assets: ${src}`, error);
    }

    if (postId) {
      try {
        const images = import.meta.glob<ImageMetadata>(
          "/src/content/blog/**/*.{png,jpg,jpeg,gif,webp}",
          {
            import: "default",
          }
        );

        const postDir = postId.includes("/")
          ? postId.substring(0, postId.lastIndexOf("/"))
          : postId.replace(/\.mdx?$/, "");

        const imagePath = `/src/content/blog/${postDir}/${src}`;

        if (images[imagePath]) {
          return await images[imagePath]();
        }
      } catch (error) {
        console.error(`Failed to import from content: ${src}`, error);
      }
    }

    console.warn(`Image not found: ${src}`);
    return null;
  }

  console.warn(`Unsupported image path format: ${src}`);
  return null;
}

export function isImageMetadata(
  src: string | ImageMetadata | null | undefined
): src is ImageMetadata {
  return typeof src === "object" && src !== null;
}

export function isExternalUrl(
  src: string | ImageMetadata | null | undefined
): boolean {
  return (
    typeof src === "string" &&
    (src.startsWith("http://") || src.startsWith("https://"))
  );
}

export function isPublicPath(
  src: string | ImageMetadata | null | undefined
): boolean {
  return typeof src === "string" && src.startsWith("/");
}
