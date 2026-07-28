export async function uploadFile(
  file: File
) {
  return {
    success: true,
    filename: file.name,
    size: file.size,
  };
}