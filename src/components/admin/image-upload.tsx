"use client";

import { useRef, useState } from "react";
import { CloudUpload, Download, ImageIcon, LoaderCircle, Trash2 } from "lucide-react";
import { uploadImageAction } from "@/actions/upload.actions";
import { toImageUrl } from "@/lib/helpers/image-url";
import { cn } from "@/lib/utils";

type ImageUploadProps = {
  value: string; 
  onChange: (url: string) => void;
  invalid?: boolean;
};

function formatSize(bytes: number) {
  return bytes > 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(2)} MB` : `${Math.ceil(bytes / 1024)} KB`;
}

export function ImageUpload({ value, onChange, invalid }: ImageUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string>();
  const [fileInfo, setFileInfo] = useState<{ name: string; size: number }>();

  async function upload(file?: File) {
    if (!file) return;
    setError(undefined);
    setUploading(true);

    const formData = new FormData();
    formData.append("image", file);
    const result = await uploadImageAction(formData);

    setUploading(false);
    if (!result.success) {
      setError(result.message);
      return;
    }

    setFileInfo({ name: file.name, size: file.size });
    onChange(result.data);
  }

  if (value) {
    const url = toImageUrl(value);
    const name = fileInfo?.name ?? value.split("/").pop();
    return (
      <div className="flex items-center gap-3 border border-gray-200 p-2">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={url} alt="" className="size-14 object-cover" />
        <span className="min-w-0 flex-1 truncate text-xs text-gray-800">{name}</span>
        {fileInfo && <span className="text-xs text-gray-400">{formatSize(fileInfo.size)}</span>}
        <a href={url} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-blue-600" aria-label="Open image">
          <Download className="size-4" />
        </a>
        <button
          type="button"
          onClick={() => {
            onChange("");
            setFileInfo(undefined);
          }}
          className="text-red-600 hover:text-red-700"
          aria-label="Remove image"
        >
          <Trash2 className="size-4" />
        </button>
      </div>
    );
  }

  return (
    <div>
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          upload(e.dataTransfer.files[0]);
        }}
        className={cn(
          "flex h-12 items-center border border-gray-200 px-4 text-xs text-gray-500 transition-colors",
          dragging && "border-blue-600 bg-blue-50",
          (invalid || error) && "border-red-600"
        )}
      >
        <ImageIcon className="size-5 text-gray-300" />
        <div className="flex flex-1 items-center justify-center gap-2">
          {uploading ? (
            <>
              <LoaderCircle className="size-4 animate-spin" /> Uploading...
            </>
          ) : (
            <>
              <CloudUpload className="size-4" />
              Drop an image here or
              <button type="button" onClick={() => inputRef.current?.click()} className="text-blue-600 hover:underline">
                select from your computer
              </button>
            </>
          )}
        </div>
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/gif,image/webp"
          className="hidden"
          onChange={(e) => {
            upload(e.target.files?.[0]);
            e.target.value = ""; 
          }}
        />
      </div>
      {error && <p className="auth-field-error">{error}</p>}
    </div>
  );
}