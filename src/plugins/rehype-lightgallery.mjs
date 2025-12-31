import { visit } from "unist-util-visit";

export function rehypeLightGallery() {
  return (tree) => {
    visit(tree, "element", (node, index, parent) => {
      if (node.tagName === "light-gallery") {
        const images = [];
        const children = [];

        if (node.children) {
          node.children.forEach((child) => {
            if (child.type === "element" && child.tagName === "a") {
              const href = child.properties?.href || "";
              const subHtml = child.properties?.["data-sub-html"] || "";

              const imgChild = child.children?.find(
                (c) => c.type === "element" && c.tagName === "img"
              );

              if (imgChild) {
                const img = {
                  src: href,
                  thumb: imgChild.properties?.src || href,
                  alt: imgChild.properties?.alt || "",
                  subHtml: subHtml,
                };
                images.push(img);
              }
            } else {
              children.push(child);
            }
          });
        }

        const properties = node.properties || {};
        properties["data-images"] = JSON.stringify(images);
        properties["data-options"] = JSON.stringify({
          thumbnail: true,
          zoom: true,
        });

        node.properties = properties;

        if (images.length > 0) {
          node.children = images.map((img) => ({
            type: "element",
            tagName: "a",
            properties: {
              href: img.src,
              "data-sub-html": img.subHtml || "",
            },
            children: [
              {
                type: "element",
                tagName: "img",
                properties: {
                  src: img.thumb,
                  alt: img.alt,
                },
                children: [],
              },
            ],
          }));
        }
      }
    });
  };
}
