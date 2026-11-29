export async function downloadPdf(
  response: Response,
  fallbackFilename: string
): Promise<void> {
  if (!response.ok) {
    let message = `Request failed (${response.status}).`;

    try {
      const data = await response.json();

      if (typeof data.detail === 'string') {
        message = data.detail;
      }
    } catch {
      // Keep the default message if the response isn't JSON.
    }

    throw new Error(message);
  }

  const blob = await response.blob();

  if (blob.size === 0) {
    throw new Error('The server returned an empty file.');
  }

  const disposition = response.headers.get('Content-Disposition');

  const filenameMatch = disposition?.match(
    /filename="?([^";]+)"?/i
  );

  const filename = filenameMatch?.[1] || fallbackFilename;
  const objectUrl = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = objectUrl;
  link.download = filename;

  document.body.appendChild(link);
  link.click();
  link.remove();

  window.setTimeout(() => {
    URL.revokeObjectURL(objectUrl);
  }, 1000);
}