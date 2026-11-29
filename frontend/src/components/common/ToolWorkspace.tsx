import { useState } from "react";
import { Link } from "react-router-dom";

import FileUpload from "./FileUpload";
import type { Tool } from "../../tools";

import { getApiUrl } from "../../services/api";
import { downloadPdf } from "../../services/download";

export default function ToolWorkspace({ tool }: { tool: Tool }) {
  const [files, setFiles] = useState<File[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [pages, setPages] = useState("1");
  const [rotation, setRotation] = useState("90");
  const [rotatePages, setRotatePages] = useState("");

  const isImagesToPdf = tool.slug === "images-to-pdf";
  const isMergePdfs = tool.slug === "merge-pdfs";
  const isExtractPages = tool.slug === "split-extract-pdf";
  const isRotatePdf = tool.slug === "rotate-pdf";
  const isExtractText = tool.slug === "extract-text";

  const isIntegrated =
    isImagesToPdf || isMergePdfs || isExtractPages || isRotatePdf || isExtractText;

  const handleFilesChange = (selectedFiles: File[]) => {
    setFiles(selectedFiles);
    setError("");
    setSuccess("");
  };

  const handlePagesChange = (value: string) => {
    setPages(value);
    setError("");
    setSuccess("");
  };

  const handleRotatePagesChange = (value: string) => {
    setRotatePages(value);
    setError("");
    setSuccess("");
  };

  // Validate page numbers such as 1,3,5 or ranges such as 2-5.
  const validatePageSelection = (value: string): string | null => {
    const normalizedPages = value.trim();

    if (!/^\d+(-\d+)?(,\s*\d+(-\d+)?)*$/.test(normalizedPages)) {
      return "Use page numbers or ranges such as 1,3,5 or 2-5.";
    }

    const invalidRange = normalizedPages.split(",").some((part) => {
      const pieces = part.trim().split("-");

      if (pieces.some((piece) => Number(piece) < 1)) {
        return true;
      }

      return pieces.length === 2 && Number(pieces[0]) > Number(pieces[1]);
    });

    if (invalidRange) {
      return "Page numbers must start at 1, and range starts cannot exceed range ends.";
    }

    return null;
  };

  const handleProcess = async () => {
    setError("");
    setSuccess("");

    if (!isIntegrated) {
      setError("This tool has not been integrated yet.");
      return;
    }

    // Images to PDF validation
    if (isImagesToPdf) {
      if (files.length === 0) {
        setError("Please select at least one image.");
        return;
      }

      if (files.length > 20) {
        setError("You can convert a maximum of 20 images at a time.");
        return;
      }

      if (files.some((file) => !/\.(jpe?g|png)$/i.test(file.name))) {
        setError("Only JPG, JPEG, and PNG images are supported.");
        return;
      }
    }

    // Merge PDFs validation
    if (isMergePdfs) {
      if (files.length < 2) {
        setError("Please select at least 2 PDF files to merge.");
        return;
      }

      if (files.length > 10) {
        setError("You can merge a maximum of 10 PDF files at a time.");
        return;
      }

      if (files.some((file) => !/\.pdf$/i.test(file.name))) {
        setError("Only PDF files are supported.");
        return;
      }
    }

    // Extract Pages validation
    if (isExtractPages) {
      if (files.length !== 1 || !/\.pdf$/i.test(files[0]?.name ?? "")) {
        setError("Please select one valid PDF file.");
        return;
      }

      if (!pages.trim()) {
        setError("Enter the page numbers or ranges to extract.");
        return;
      }

      const pageError = validatePageSelection(pages);

      if (pageError) {
        setError(pageError);
        return;
      }
    }

    // Rotate PDF validation
    if (isRotatePdf) {
      if (files.length !== 1 || !/\.pdf$/i.test(files[0]?.name ?? "")) {
        setError("Please select one valid PDF file to rotate.");
        return;
      }

      if (!["90", "180", "270"].includes(rotation)) {
        setError("Choose a rotation of 90°, 180°, or 270°.");
        return;
      }

      // An empty page selection means rotate every page.
      if (rotatePages.trim()) {
        const pageError = validatePageSelection(rotatePages);

        if (pageError) {
          setError(pageError);
          return;
        }
      }
    }

    // Extract Text validation
    if (isExtractText) {
      if (files.length !== 1 || !/\.pdf$/i.test(files[0]?.name ?? "")) {
        setError("Please select one valid PDF file to extract text from.");
        return;
      }
    }

    // Build request payload according to the selected tool.
    const formData = new FormData();

    if (isExtractText) {
      formData.append("file", files[0]);
    } else if (isExtractPages) {
      formData.append("file", files[0]);
      formData.append("pages", pages.trim());
    } else if (isRotatePdf) {
      formData.append("file", files[0]);
      formData.append("rotation", rotation);

      if (rotatePages.trim()) {
        formData.append("pages", rotatePages.trim());
      }
    } else {
      files.forEach((file) => {
        formData.append("files", file);
      });
    }

    setIsProcessing(true);

    try {
      const response = await fetch(getApiUrl(tool.endpoint), {
        method: "POST",
        body: formData,
      });

      const outputFilename = isImagesToPdf
        ? "nova-images.pdf"
        : isMergePdfs
          ? "nova-merged.pdf"
          : isExtractPages
            ? "nova-extracted-pages.pdf"
            : isRotatePdf
              ? "nova-rotated.pdf"
              : "nova-extracted-text.txt";

      if (isExtractText) {
        if (!response.ok) {
          let message = "Text extraction failed. Please try again.";
          try {
            const body = await response.json();
            if (typeof body.detail === "string") message = body.detail;
          } catch {
            // Keep the fallback message if the response isn't JSON.
          }
          throw new Error(message);
        }

        const blob = await response.blob();
        if (blob.size === 0) {
          throw new Error("The extracted text file is empty.");
        }

        const disposition = response.headers.get("Content-Disposition") ?? "";
        const filenameMatch = disposition.match(/filename\*=UTF-8''([^;]+)|filename="?([^";]+)"?/i);
        const filename = filenameMatch
          ? decodeURIComponent(filenameMatch[1] || filenameMatch[2])
          : outputFilename;
        const objectUrl = URL.createObjectURL(blob);
        const anchor = document.createElement("a");
        anchor.href = objectUrl;
        anchor.download = filename;
        document.body.appendChild(anchor);
        anchor.click();
        anchor.remove();
        URL.revokeObjectURL(objectUrl);
      } else {
        await downloadPdf(response, outputFilename);
      }

      if (isImagesToPdf) {
        setSuccess("Your PDF has been generated and downloaded successfully.");
      } else if (isMergePdfs) {
        setSuccess("Your PDFs have been merged and downloaded successfully.");
      } else if (isExtractPages) {
        setSuccess(
          "The selected pages have been extracted and downloaded successfully.",
        );
      } else if (isRotatePdf) {
        setSuccess("Your rotated PDF has been downloaded successfully.");
      } else if (isExtractText) {
        setSuccess("Text has been extracted and downloaded as a TXT file.");
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while processing your files.",
      );
    } finally {
      setIsProcessing(false);
    }
  };

  const buttonLabel = isProcessing
    ? isImagesToPdf
      ? "Generating PDF..."
      : isMergePdfs
        ? "Merging PDFs..."
        : isExtractPages
          ? "Extracting Pages..."
          : isRotatePdf
            ? "Rotating PDF..."
            : isExtractText
              ? "Extracting Text..."
              : "Processing..."
    : isImagesToPdf
      ? "Convert Images to PDF"
      : isMergePdfs
        ? "Merge PDF Files"
        : isExtractPages
          ? "Extract Selected Pages"
          : isRotatePdf
            ? "Rotate PDF"
            : isExtractText
              ? "Extract Text"
              : "Process Files";

  const instruction = isImagesToPdf
    ? "Select your JPG or PNG images to create a downloadable PDF."
    : isMergePdfs
      ? "Select 2–10 PDF files. They will be merged in the order selected."
      : isExtractPages
        ? "Upload one PDF and specify which pages you want to extract."
        : isRotatePdf
          ? "Upload one PDF, choose a rotation angle, and optionally select specific pages."
          : isExtractText
            ? "Upload a PDF to extract its selectable text into a downloadable TXT file."
            : "Select your file to prepare the task.";

  return (
    <section className="page tool-page">
      <Link to="/" className="back-link">
        ← All tools
      </Link>

      <div className="eyebrow">PDF WORKSPACE / TOOL</div>

      <div className="tool-title-row">
        <div>
          <h1>{tool.title}</h1>
          <p className="intro">{tool.description}</p>
        </div>

        <div className="tool-icon large">{tool.icon}</div>
      </div>

      <div className="work-panel">
        <div className="panel-heading">
          <div>
            <h2>Start with your file</h2>
            <p>{instruction}</p>
          </div>

          <span className="step-pill">STEP 01</span>
        </div>

        <FileUpload
          tool={tool}
          files={files}
          onFilesChange={handleFilesChange}
        />

        {/* Extract Pages controls */}
        {isExtractPages && (
          <div className="page-selection-field">
            <label htmlFor="pages-to-extract">Pages to extract</label>

            <input
              id="pages-to-extract"
              type="text"
              value={pages}
              onChange={(event) => handlePagesChange(event.target.value)}
              placeholder="e.g. 1,3,5 or 2-5"
              aria-describedby="pages-help"
            />

            <p id="pages-help" className="muted">
              Enter individual page numbers, ranges, or both. For example:
              1,3-5,8.
            </p>
          </div>
        )}

        {/* Rotate PDF controls */}
        {isRotatePdf && (
          <>
            <div className="page-selection-field">
              <label htmlFor="rotation-angle">Rotation angle</label>

              <select
                id="rotation-angle"
                value={rotation}
                onChange={(event) => {
                  setRotation(event.target.value);
                  setError("");
                  setSuccess("");
                }}
              >
                <option value="90">90° clockwise</option>
                <option value="180">180°</option>
                <option value="270">270° clockwise</option>
              </select>

              <p className="muted">
                Choose how far to rotate the selected PDF pages clockwise.
              </p>
            </div>

            <div className="page-selection-field">
              <label htmlFor="pages-to-rotate">
                Pages to rotate <span>(optional)</span>
              </label>

              <input
                id="pages-to-rotate"
                type="text"
                value={rotatePages}
                onChange={(event) =>
                  handleRotatePagesChange(event.target.value)
                }
                placeholder="Leave blank to rotate all pages"
                aria-describedby="rotate-pages-help"
              />

              <p id="rotate-pages-help" className="muted">
                Rotate specific pages using numbers or ranges, such as 1,3 or
                2-4. Leave blank to rotate every page.
              </p>
            </div>
          </>
        )}

        {/* Extract Text guidance */}
        {isExtractText && (
          <p className="muted">
            This extracts selectable text from the PDF. Scanned pages that contain
            only images may require OCR and might not produce text.
          </p>
        )}

        {/* Error message */}
        {error && (
          <div className="notice" role="alert">
            <span>!</span>
            <p>{error}</p>
          </div>
        )}

        {/* Success message */}
        {success && (
          <div className="notice" role="status">
            <span>✓</span>
            <p>{success}</p>
          </div>
        )}

        {/* Not-yet-integrated tools */}
        {!isIntegrated && (
          <div className="notice">
            <span>ⓘ</span>
            <p>
              This tool will be enabled after its frontend integration is
              implemented.
            </p>
          </div>
        )}

        {/* Merge PDF guidance */}
        {isMergePdfs && (
          <p className="muted">
            Maximum 10 PDFs per merge. Files will be combined in the order
            displayed above.
          </p>
        )}

        {/* Extract Pages guidance */}
        {isExtractPages && (
          <p className="muted">
            Page numbering starts at 1. The backend validates the requested
            pages against the PDF&apos;s actual page count.
          </p>
        )}

        {/* Rotate PDF guidance */}
        {isRotatePdf && (
          <p className="muted">
            The original file will remain unchanged. NOVA will generate a
            separate rotated PDF for download.
          </p>
        )}

        <button
          className="primary-button"
          type="button"
          onClick={handleProcess}
          disabled={
            isProcessing ||
            !isIntegrated ||
            files.length === 0 ||
            (isMergePdfs && files.length < 2)
          }
        >
          {buttonLabel}
          <span>→</span>
        </button>
      </div>

      <div className="workflow-strip">
        <div>
          <span>01</span>
          <strong>Upload</strong>
          <small>Select your file(s)</small>
        </div>

        <i>→</i>

        <div>
          <span>02</span>
          <strong>Process</strong>
          <small>Backend validation</small>
        </div>

        <i>→</i>

        <div>
          <span>03</span>
          <strong>Download</strong>
          <small>Get your result</small>
        </div>
      </div>
    </section>
  );
}
