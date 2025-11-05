export function base64ToMulterFile(
  base64String: string,
  filename: string,
): Express.Multer.File {
  const matches = base64String.match(/^data:(.+);base64,(.+)$/);
  if (!matches) {
    throw new Error('Invalid base64 string');
  }

  const mimeType = matches[1];
  const buffer = Buffer.from(matches[2], 'base64');

  const file: Express.Multer.File = {
    fieldname: 'file',
    originalname: filename,
    encoding: '7bit',
    mimetype: mimeType,
    buffer,
    size: buffer.length,
    destination: '',
    filename,
    path: '',
    stream: null, // Optional: stream is typically not required.
  };

  return file;
}
