import { ComponentType } from "react";

/**
 * This High Order Component will use to make a component lazy load, it will provide a wrapper to handle catch cases
 */
const loadbleLazy: (
  componentImport: () => Promise<any>,
) => Promise<{ default: ComponentType<any> }> = (
  componentImport: () => Promise<any>,
) =>
  new Promise((resolve, reject) => {
    componentImport()
      .then((component: any) =>
        resolve(component as { default: ComponentType<any> }),
      )
      .catch((error) => {
        // If we face chunkLoadError which means chunk is not present then forcefully reload the window
        if (error?.name === "ChunkLoadError") {
          window.location.reload();
        }
        reject(error);
      });
  });

export { loadbleLazy };
