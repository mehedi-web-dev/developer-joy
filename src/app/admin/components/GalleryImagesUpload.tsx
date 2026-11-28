"use client";

import React, { useState, useRef, useCallback } from "react";
import {
  UploadCloud,
  Image as ImageIcon,
  Trash2,
  ChevronLeft,
  ChevronRight,
  Plus,
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  Link2,
  RefreshCw,
  X,
  GripVertical,
} from "lucide-react";
import { uploadAdminImage } from "@/lib/api";

export interface GalleryImagesUploadProps {
  images: string[];
  onChange: (images: string[]) => void;
  maxImages?: number;
  disabled?: boolean;
}

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB per image
const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp"];

// Basic URL validator
function isValidUrl(string: string) {
  if (!string || !string.trim()) return false;
  try {
    const url = new URL(string.trim());
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export default function GalleryImagesUpload({
  images,
  onChange,
  maxImages = 50,
  disabled = false,
}: GalleryImagesUploadProps) {
  const [isDraggingZone, setIsDraggingZone] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<{ current: number; total: number } | null>(null);
  const [errors, setErrors] = useState<string[]>([]);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Manual URL entry
  const [manualUrl, setManualUrl] = useState("");
  const [manualUrlError, setManualUrlError] = useState<string | null>(null);

  // Drag-and-drop reorder state
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Process files (multi-file support)
  const handleFiles = useCallback(
    async (fileList: FileList | File[]) => {
      const files = Array.from(fileList);
      if (files.length === 0) return;

      setErrors([]);
      setSuccessMessage(null);

      // Check max limit
      const availableSlots = maxImages - images.length;
      if (availableSlots <= 0) {
        setErrors([`Maximum gallery limit reached (${maxImages} images). Please remove some images first.`]);
        return;
      }

      const filesToProcess = files.slice(0, availableSlots);
      if (files.length > availableSlots) {
        setErrors([
          `Only ${availableSlots} images can be added. The remaining ${files.length - availableSlots} images were skipped.`,
        ]);
      }

      const newUrls: string[] = [];
      const uploadErrors: string[] = [];

      setUploading(true);
      setUploadProgress({ current: 0, total: filesToProcess.length });

      for (let i = 0; i < filesToProcess.length; i++) {
        const file = filesToProcess[i];
        setUploadProgress({ current: i + 1, total: filesToProcess.length });

        // 1. Validate file type
        if (!ACCEPTED_TYPES.includes(file.type)) {
          uploadErrors.push(`"${file.name}": Unsupported format (${file.type || "unknown"}). Only JPEG, PNG, and WEBP are allowed.`);
          continue;
        }

        // 2. Validate file size (max 5 MB)
        if (file.size > MAX_FILE_SIZE_BYTES) {
          const sizeMb = (file.size / (1024 * 1024)).toFixed(2);
          uploadErrors.push(`"${file.name}": Size exceeds 5 MB limit (${sizeMb} MB).`);
          continue;
        }

        // 3. Upload to backend proxy
        try {
          const res = await uploadAdminImage(file);
          if (res.success && res.data?.url) {
            newUrls.push(res.data.url);
          } else {
            uploadErrors.push(`"${file.name}": ${res.message || "Upload failed."}`);
          }
        } catch (err: unknown) {
          const msg = err instanceof Error ? err.message : String(err);
          uploadErrors.push(`"${file.name}": ${msg}`);
        }
      }

      setUploading(false);
      setUploadProgress(null);

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

      if (newUrls.length > 0) {
        onChange([...images, ...newUrls]);
        setSuccessMessage(`Successfully uploaded ${newUrls.length} image${newUrls.length > 1 ? "s" : ""} to gallery!`);
        setTimeout(() => setSuccessMessage(null), 4000);
      }

      if (uploadErrors.length > 0) {
        setErrors((prev) => [...prev, ...uploadErrors]);
      }
    },
    [images, maxImages, onChange]
  );

  // File Dropzone Handlers
  const handleZoneDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!disabled && !uploading) {
      setIsDraggingZone(true);
    }
  };

  const handleZoneDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDraggingZone(false);
  };

  const handleZoneDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDraggingZone(false);
    if (disabled || uploading) return;

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFiles(e.dataTransfer.files);
    }
  };

  // Manual URL Add Handler
  const handleAddManualUrl = () => {
    setManualUrlError(null);
    const trimmed = manualUrl.trim();
    if (!trimmed) {
      setManualUrlError("Please enter an image URL.");
      return;
    }
    if (!isValidUrl(trimmed)) {
      setManualUrlError("URL must start with http:// or https://");
      return;
    }
    if (images.length >= maxImages) {
      setManualUrlError(`Maximum gallery limit reached (${maxImages} images).`);
      return;
    }

    onChange([...images, trimmed]);
    setManualUrl("");
    setSuccessMessage("Image URL added to gallery!");
    setTimeout(() => setSuccessMessage(null), 3000);
  };

  // Remove single image
  const handleRemoveImage = (indexToRemove: number) => {
    const updated = images.filter((_, idx) => idx !== indexToRemove);
    onChange(updated);
  };

  // Reorder: Move Left (earlier)
  const handleMoveLeft = (index: number) => {
    if (index <= 0) return;
    const updated = [...images];
    const temp = updated[index];
    updated[index] = updated[index - 1];
    updated[index - 1] = temp;
    onChange(updated);
  };

  // Reorder: Move Right (later)
  const handleMoveRight = (index: number) => {
    if (index >= images.length - 1) return;
    const updated = [...images];
    const temp = updated[index];
    updated[index] = updated[index + 1];
    updated[index + 1] = temp;
    onChange(updated);
  };

  // Drag and drop reordering handlers
  const handleItemDragStart = (e: React.DragEvent, index: number) => {
    if (disabled) return;
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = "move";
    // Set a text identifier so drop knows it's an internal reorder
    e.dataTransfer.setData("text/plain", index.toString());
  };

  const handleItemDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    e.stopPropagation();
    if (draggedIndex === null || draggedIndex === index) return;
    setDragOverIndex(index);
  };

  const handleItemDrop = (e: React.DragEvent, targetIndex: number) => {
    e.preventDefault();
    e.stopPropagation();
    if (draggedIndex === null || draggedIndex === targetIndex) {
      setDraggedIndex(null);
      setDragOverIndex(null);
      return;
    }

    const updated = [...images];
    const [movedItem] = updated.splice(draggedIndex, 1);
    updated.splice(targetIndex, 0, movedItem);

    onChange(updated);
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  const handleItemDragEnd = () => {
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  // Clear all images
  const handleClearAll = () => {
    if (window.confirm("Are you sure you want to remove all gallery images?")) {
      onChange([]);
    }
  };

  return (
    <div className="space-y-4">
      {/* Header with image count & clear action */}
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-300">
            Gallery Images
          </span>
          <p className="text-[11px] text-slate-400 mt-0.5">
            Showcase multiple high-resolution screenshots of this project in detail.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-slate-800 px-2.5 py-0.5 text-[11px] font-medium text-slate-300 border border-slate-700">
            {images.length} / {maxImages}
          </span>
          {images.length > 0 && !disabled && (
            <button
              type="button"
              onClick={handleClearAll}
              className="text-[11px] text-rose-400 hover:text-rose-300 hover:underline transition-colors ml-1"
            >
              Clear all
            </button>
          )}
        </div>
      </div>

      {/* Upload Dropzone */}
      <div
        onDragOver={handleZoneDragOver}
        onDragLeave={handleZoneDragLeave}
        onDrop={handleZoneDrop}
        onClick={() => {
          if (!disabled && !uploading && fileInputRef.current) {
            fileInputRef.current.click();
          }
        }}
        className={`relative flex flex-col items-center justify-center rounded-2xl border-2 border-dashed p-6 text-center transition-all cursor-pointer ${
          isDraggingZone
            ? "border-[#0D8BFF] bg-[#0D8BFF]/10 scale-[1.01]"
            : "border-slate-800 bg-slate-900/40 hover:border-slate-700 hover:bg-slate-900/60"
        } ${disabled || uploading ? "opacity-60 cursor-not-allowed pointer-events-none" : ""}`}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/jpeg,image/png,image/webp"
          onChange={(e) => {
            if (e.target.files && e.target.files.length > 0) {
              handleFiles(e.target.files);
            }
          }}
          className="hidden"
          disabled={disabled || uploading}
        />

        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-800/80 text-[#0D8BFF] mb-3">
          {uploading ? (
            <RefreshCw size={22} className="animate-spin text-[#0D8BFF]" />
          ) : (
            <UploadCloud size={24} />
          )}
        </div>

        {uploading && uploadProgress ? (
          <div>
            <p className="text-xs font-semibold text-slate-200">
              Uploading {uploadProgress.current} of {uploadProgress.total} image{uploadProgress.total > 1 ? "s" : ""} to ImgBB…
            </p>
            <p className="text-[11px] text-slate-400 mt-1">Please keep this page open while images process.</p>
          </div>
        ) : (
          <div>
            <p className="text-xs font-semibold text-slate-200">
              <span className="text-[#0D8BFF]">Click to upload</span> or drag and drop multiple images
            </p>
            <p className="text-[11px] text-slate-400 mt-1">
              Supports JPEG, PNG, and WEBP up to 5 MB per image.
            </p>
          </div>
        )}
      </div>

      {/* Manual URL Input Bar */}
      <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3">
        <label className="block text-[11px] font-medium text-slate-400 mb-1.5 flex items-center gap-1.5">
          <Link2 size={13} className="text-[#0D8BFF]" />
          <span>Or add image by direct URL:</span>
        </label>
        <div className="flex gap-2">
          <input
            type="url"
            value={manualUrl}
            onChange={(e) => {
              setManualUrl(e.target.value);
              if (manualUrlError) setManualUrlError(null);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleAddManualUrl();
              }
            }}
            placeholder="https://images.unsplash.com/... or https://i.ibb.co/..."
            disabled={disabled || uploading}
            className={`flex-1 rounded-lg border bg-slate-950 px-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none transition-colors ${
              manualUrlError ? "border-rose-500" : "border-slate-800 focus:border-[#0D8BFF]"
            }`}
          />
          <button
            type="button"
            onClick={handleAddManualUrl}
            disabled={disabled || uploading || !manualUrl.trim()}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0D8BFF] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#0D8BFF]/90 disabled:opacity-50 transition-all cursor-pointer"
          >
            <Plus size={13} />
            <span>Add URL</span>
          </button>
        </div>
        {manualUrlError && <p className="mt-1 text-[11px] text-rose-400">{manualUrlError}</p>}
      </div>

      {/* Notification Alerts */}
      {successMessage && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs text-emerald-300 animate-in fade-in">
          <CheckCircle2 size={15} className="text-emerald-400 shrink-0" />
          <span>{successMessage}</span>
        </div>
      )}

      {errors.length > 0 && (
        <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-300 space-y-1 animate-in fade-in">
          <div className="flex items-center justify-between font-semibold">
            <span className="flex items-center gap-1.5">
              <AlertTriangle size={15} className="text-rose-400" />
              <span>Upload Issues ({errors.length})</span>
            </span>
            <button
              type="button"
              onClick={() => setErrors([])}
              className="text-slate-400 hover:text-slate-200 p-0.5"
            >
              <X size={13} />
            </button>
          </div>
          <ul className="list-disc list-inside space-y-0.5 text-[11px] text-rose-300/90 pl-1">
            {errors.map((err, i) => (
              <li key={i}>{err}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Image Previews & Reordering Grid */}
      {images.length > 0 ? (
        <div className="space-y-2">
          <div className="flex items-center justify-between text-[11px] text-slate-400">
            <span>Drag items or use arrow buttons to arrange order:</span>
            <span>First image acts as visual lead</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {images.map((url, idx) => {
              const isFirst = idx === 0;
              const isLast = idx === images.length - 1;
              const isBeingDragged = draggedIndex === idx;
              const isDropTarget = dragOverIndex === idx;

              return (
                <div
                  key={`${url}-${idx}`}
                  draggable={!disabled}
                  onDragStart={(e) => handleItemDragStart(e, idx)}
                  onDragOver={(e) => handleItemDragOver(e, idx)}
                  onDrop={(e) => handleItemDrop(e, idx)}
                  onDragEnd={handleItemDragEnd}
                  className={`group relative flex flex-col rounded-xl border bg-slate-900/90 overflow-hidden transition-all ${
                    isBeingDragged
                      ? "opacity-30 border-dashed border-[#0D8BFF]"
                      : isDropTarget
                      ? "border-[#0D8BFF] ring-2 ring-[#0D8BFF]/40 scale-[1.02]"
                      : "border-slate-800 hover:border-slate-700 shadow-sm"
                  }`}
                >
                  {/* Image Preview Container */}
                  <div className="relative aspect-video w-full bg-slate-950 overflow-hidden">
                    <img
                      src={url}
                      alt={`Gallery item ${idx + 1}`}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      onError={(e) => {
                        // Image load failure fallback
                        (e.target as HTMLElement).style.display = "none";
                      }}
                    />

                    {/* Order Badge */}
                    <div className="absolute top-1.5 left-1.5 flex items-center gap-1 rounded-md bg-black/75 px-1.5 py-0.5 text-[10px] font-bold text-white backdrop-blur-sm">
                      <span>#{idx + 1}</span>
                      {isFirst && <span className="text-[9px] text-[#0D8BFF] font-semibold">(Lead)</span>}
                    </div>

                    {/* Drag Handle Indicator */}
                    {!disabled && (
                      <div className="absolute top-1.5 right-1.5 rounded-md bg-black/60 p-1 text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity cursor-grab active:cursor-grabbing">
                        <GripVertical size={13} />
                      </div>
                    )}
                  </div>

                  {/* Card Controls Footer */}
                  <div className="flex items-center justify-between border-t border-slate-800/80 bg-slate-950/80 px-2 py-1.5">
                    {/* Reorder Buttons */}
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => handleMoveLeft(idx)}
                        disabled={disabled || isFirst}
                        title="Move Earlier"
                        className="rounded p-1 text-slate-400 hover:bg-slate-800 hover:text-slate-200 disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-slate-400 transition-colors"
                      >
                        <ChevronLeft size={13} />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleMoveRight(idx)}
                        disabled={disabled || isLast}
                        title="Move Later"
                        className="rounded p-1 text-slate-400 hover:bg-slate-800 hover:text-slate-200 disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-slate-400 transition-colors"
                      >
                        <ChevronRight size={13} />
                      </button>
                    </div>

                    {/* Action Buttons: View in new tab & Delete */}
                    <div className="flex items-center gap-1">
                      <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="View Full Size"
                        className="rounded p-1 text-slate-400 hover:bg-slate-800 hover:text-slate-200 transition-colors"
                      >
                        <ExternalLink size={12} />
                      </a>
                      {!disabled && (
                        <button
                          type="button"
                          onClick={() => handleRemoveImage(idx)}
                          title="Remove Image"
                          className="rounded p-1 text-rose-400 hover:bg-rose-500/10 hover:text-rose-300 transition-colors"
                        >
                          <Trash2 size={12} />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-slate-800/80 bg-slate-900/20 p-5 text-center">
          <ImageIcon className="mx-auto text-slate-600 mb-2" size={24} />
          <p className="text-xs text-slate-400">No gallery images added yet.</p>
          <p className="text-[11px] text-slate-500 mt-0.5">
            Images uploaded above will appear here in the showcase order.
          </p>
        </div>
      )}
    </div>
  );
}
