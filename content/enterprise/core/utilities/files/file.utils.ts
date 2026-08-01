/* =====================================================================
   File Utilities
===================================================================== */

export const FileUtils = {

  extension(filename: string): string {

    return filename.split(".").pop()?.toLowerCase() ?? "";

  },

  filename(filename: string): string {

    return filename.replace(/\.[^/.]+$/, "");

  },

  isImage(filename: string): boolean {

    return [

      "jpg",

      "jpeg",

      "png",

      "gif",

      "svg",

      "webp"

    ].includes(this.extension(filename));

  },

  bytesToMB(bytes: number): number {

    return bytes / (1024 * 1024);

  },

  bytesToKB(bytes: number): number {

    return bytes / 1024;

  }

} as const;