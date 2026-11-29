import { useRef, useState } from "react";
import type { ChangeEvent, DragEvent } from "react";
import type { Tool } from "../../tools";

type FileUploadProps = {
  tool: Tool;
  files: File[];
  onFilesChange: (files: File[]) => void;
};

export default function FileUpload({
  tool,
  files,
  onFilesChange,
}: FileUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const multiple = tool.mode === "multiple";

  const update = (list: FileList | null) => {
    const selected = list ? Array.from(list) : [];
    onFilesChange(multiple ? selected : selected.slice(0, 1));
  };

  const onChange = (event: ChangeEvent<HTMLInputElement>) => {
    update(event.currentTarget.files);

    // Allow selecting the same file again after removing it.
    event.currentTarget.value = "";
  };

  const onDrop = (event: DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    setDragging(false);

    const dropped = Array.from(event.dataTransfer.files);
    onFilesChange(multiple ? dropped : dropped.slice(0, 1));
  };

  const removeFile = (index: number) => {
    onFilesChange(files.filter((_, i) => i !== index));
  };

  return (
    <>
      <label
        className={`drop-zone ${dragging ? "is-dragging" : ""}`}
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
      >
        <input
          ref={inputRef}
          className="file-input-hidden"
          type="file"
          multiple={multiple}
          accept={tool.accept}
          onChange={onChange}
        />

        <span className="upload-icon">↑</span>

        <strong>
          {dragging
            ? "Drop your file here"
            : `Drop ${multiple ? "files" : "a file"} here or browse`}
        </strong>

        <span className="muted">Supported: {tool.formats}</span>

        <button
          className="browse-button"
          type="button"
          onClick={() => inputRef.current?.click()}
        >
          Browse files
        </button>
      </label>

      {files.length === 0 ? (
        <p className="selected-files">No files selected</p>
      ) : (
        <div className="file-list" aria-live="polite">
          {files.map((file, index) => (
            <div
              className="file-item"
              key={`${file.name}-${file.lastModified}-${index}`}
            >
              <span className="file-type">
                {file.type.startsWith("image/") ? "IMG" : "PDF"}
              </span>

              <div className="file-details">
                <strong>{file.name}</strong>
                <small>{(file.size / (1024 * 1024)).toFixed(2)} MB</small>
              </div>

              <button
                className="remove-file"
                type="button"
                onClick={() => removeFile(index)}
                aria-label={`Remove ${file.name}`}
              >
                Remove
              </button>
            </div>
          ))}

          <button
            type="button"
            className="replace-files"
            onClick={() => inputRef.current?.click()}
          >
            Replace selection
          </button>
        </div>
      )}
    </>
  );
}
