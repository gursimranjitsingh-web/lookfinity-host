/**
 * Detects the general category of a given file based on its MIME type.
 * Supports common types like image, video, audio, pdf, word, excel, ppt, text, and zip.
 * Returns a string label for the type, or "unknown" if not recognized.
 *
 * @param file - The file object to inspect (usually from an input element or drag-drop).
 * @returns A string indicating the file type category.
 */
export function detectFileType(file: File): string {
  const type = file.type;

  if (type.startsWith("image/")) {
    return "image";
  } else if (type.startsWith("video/")) {
    return "video";
  } else if (type.startsWith("audio/")) {
    return "audio";
  } else if (type === "application/pdf") {
    return "pdf";
  } else if (
    type === "application/msword" ||
    type ===
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
  ) {
    return "word";
  } else if (
    type === "application/vnd.ms-excel" ||
    type === "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
  ) {
    return "excel";
  } else if (
    type === "application/vnd.ms-powerpoint" ||
    type ===
      "application/vnd.openxmlformats-officedocument.presentationml.presentation"
  ) {
    return "powerpoint";
  } else if (type.startsWith("text/")) {
    return "text";
  } else if (
    type === "application/zip" ||
    type === "application/x-zip-compressed"
  ) {
    return "zip";
  } else {
    return "unknown";
  }
}
