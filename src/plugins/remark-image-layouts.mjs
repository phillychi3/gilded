import { visit } from "unist-util-visit";

export function remarkImageLayouts() {
  return (tree) => {
    visit(tree, (node) => {
      if (node.type === "containerDirective") {
        const type = node.name;

        if (type === "gallery") {
          const data = node.data || (node.data = {});
          const useSwiper = node.attributes?.swiper !== "false";

          data.hName = useSwiper ? "div" : "light-gallery";
          data.hProperties = useSwiper
            ? {
                class: "swiper",
                id: `swiper-${Math.floor(Math.random() * 1000000)}`,
              }
            : {
                class: "gallery-container",
              };

          if (node.children) {
            const newChildren = [];
            const imageLinks = [];

            node.children.forEach((child) => {
              if (child.type === "paragraph" && child.children) {
                child.children.forEach((grandChild) => {
                  let imageUrl = null;

                  if (
                    grandChild.type === "link" &&
                    grandChild.url?.startsWith("http")
                  ) {
                    imageUrl = grandChild.url;
                  } else if (grandChild.type === "text") {
                    const url = grandChild.value.trim();
                    if (url && url.startsWith("http")) {
                      imageUrl = url;
                    }
                  } else if (grandChild.type === "image" && grandChild.url) {
                    imageUrl = grandChild.url;
                  }

                  if (imageUrl) {
                    imageLinks.push({
                      type: "paragraph",
                      data: {
                        hName: "a",
                        hProperties: useSwiper
                          ? {
                              href: imageUrl,
                              "data-lg-size": "1600-1600",
                              class: "swiper-slide",
                            }
                          : {
                              href: imageUrl,
                              "data-lg-size": "1600-1600",
                            },
                      },
                      children: [
                        {
                          type: "image",
                          url: imageUrl,
                          alt: "",
                          data: {
                            hProperties: {
                              alt: "",
                              src: imageUrl,
                            },
                          },
                        },
                      ],
                    });
                  }
                });
              }
            });

            if (useSwiper) {
              const wrapperId = `lg-${Math.floor(Math.random() * 1000000)}`;
              newChildren.push({
                type: "paragraph",
                data: {
                  hName: "div",
                  hProperties: {
                    class: "swiper-wrapper",
                    id: wrapperId,
                  },
                },
                children: imageLinks,
              });
              newChildren.push({
                type: "paragraph",
                data: {
                  hName: "div",
                  hProperties: {
                    class: "swiper-button-prev",
                  },
                },
                children: [],
              });
              newChildren.push({
                type: "paragraph",
                data: {
                  hName: "div",
                  hProperties: {
                    class: "swiper-button-next",
                  },
                },
                children: [],
              });
            } else {
              newChildren.push(...imageLinks);
            }

            node.children = newChildren;
          }
        }

        if (type === "imagegrid") {
          const data = node.data || (node.data = {});

          data.hName = "div";
          data.hProperties = {
            class: "image-grid",
          };

          if (node.children) {
            const newChildren = [];
            node.children.forEach((child) => {
              if (child.type === "paragraph" && child.children) {
                child.children.forEach((grandChild) => {
                  if (
                    grandChild.type === "link" &&
                    grandChild.url?.startsWith("http")
                  ) {
                    newChildren.push({
                      type: "paragraph",
                      children: [
                        {
                          type: "image",
                          url: grandChild.url,
                          alt: "",
                        },
                      ],
                    });
                  }
                  // 處理 text 節點（純文字 URL）
                  else if (grandChild.type === "text") {
                    const url = grandChild.value.trim();
                    if (url && url.startsWith("http")) {
                      newChildren.push({
                        type: "paragraph",
                        children: [
                          {
                            type: "image",
                            url: url,
                            alt: "",
                          },
                        ],
                      });
                    }
                  }
                  // 保留現有的圖片節點
                  else if (grandChild.type === "image") {
                    newChildren.push({
                      type: "paragraph",
                      children: [grandChild],
                    });
                  }
                });
              } else {
                newChildren.push(child);
              }
            });
            node.children = newChildren;
          }
        }

        // Handle fullpage-image directive
        if (type === "fullpage-image") {
          const data = node.data || (node.data = {});
          data.hName = "div";
          data.hProperties = {
            class: "fullpage-image",
          };

          // Extract src from attributes
          const src = node.attributes?.src;
          const alt = node.attributes?.alt || "";

          if (src) {
            node.children = [
              {
                type: "paragraph",
                children: [
                  {
                    type: "image",
                    url: src,
                    alt: alt,
                  },
                ],
              },
            ];
          }
        }

        // Handle fullpage-image-content directive
        if (type === "fullpage-image-content") {
          const data = node.data || (node.data = {});
          data.hName = "div";
          data.hProperties = {
            class: "fullpage-image-content",
          };

          const src = node.attributes?.src;
          const alt = node.attributes?.alt || "";

          if (src && node.children) {
            // Add image at the beginning
            const imageNode = {
              type: "paragraph",
              children: [
                {
                  type: "image",
                  url: src,
                  alt: alt,
                },
              ],
            };

            // Wrap existing content in overlay div
            const contentOverlay = {
              type: "paragraph",
              data: {
                hName: "div",
                hProperties: {
                  class: "content-overlay",
                },
              },
              children: node.children,
            };

            node.children = [imageNode, contentOverlay];
          }
        }
      }
    });
  };
}
