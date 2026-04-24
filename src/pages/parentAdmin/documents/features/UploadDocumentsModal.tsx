import React, { useRef, useState } from "react";
import { Modal, Button, useToastContext } from "@/components";
import { ExportIcon } from "@/assets/svgIcons";
import { useUploadDocumentForChildMutation } from "@/services";

interface UploadDocumentsModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedChild?: any;
  refetch?: any;
}

const UploadDocumentsModal: React.FC<UploadDocumentsModalProps> = ({
  isOpen,
  onClose,
  selectedChild,
  refetch,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const maxFiles = 5;

  const [uploadedFiles, setLocalUploadedFiles] = useState<File[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadDocumentForChild, { isLoading }] =
    useUploadDocumentForChildMutation();
  const toast = useToastContext();
  // Open file picker
  const handleFileSelect = () => {
    fileInputRef.current?.click();
  };

  // Core handler for both click & drop
  const handleFiles = (files: FileList) => {
    const newFiles = Array.from(files);

    setLocalUploadedFiles((prev) => {
      const combined = [...prev, ...newFiles].slice(0, maxFiles);

      return combined;
    });
  };

  // File input change
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      handleFiles(e.target.files);
      e.target.value = ""; // allow same file again
    }
  };

  // Drag events
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    if (e.dataTransfer.files) {
      handleFiles(e.dataTransfer.files);
    }
  };

  // Remove file
  const removeFile = (index: number) => {
    setLocalUploadedFiles((prev) => {
      const updated = prev.filter((_, i) => i !== index);

      return updated;
    });
  };

  const handleSubmit = async (e: any) => {
    try {
      const formData = new FormData();
      uploadedFiles?.forEach((file: File) => {
        formData.append("file", file);
      });
      const resp = await uploadDocumentForChild({
        id: selectedChild,
        formData,
      }).unwrap();
      if (resp.success === true) {
        toast.success("Documents uploaded successfully");
        refetch();
        onClose();
      }
    } catch (error: any) {
      const errorMessage = error?.message || error?.data?.message;
      toast.error(errorMessage || "Something went wrong");
    }
  };

  const footer = (
    <div className="flex justify-end">
      <Button
        className="rounded-lg py-2 !bg-parent-primary font-medium font-dm"
        onClick={handleSubmit}
        loading={isLoading}
        disabled={isLoading}
      >
        Submit
      </Button>
    </div>
  );

  return (
    <Modal
      title="Upload Documents"
      description="Upload progress reports, session notes, and other therapy documents"
      isOpen={isOpen}
      onClose={onClose}
      footer={footer}
      size="lg"
    >
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`
          border-2 border-dashed rounded-xl p-12 text-center transition-colors
          ${
            isDragging
              ? "border-blue-500 bg-parent-primary-50"
              : "border-gray-300 bg-gray-50"
          }
        `}
      >
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mb-4">
            <ExportIcon height="32" width="32" />
          </div>

          <p className="text-base font-medium mb-2">
            Drop files here or click to browse
          </p>

          <p className="text-sm text-gray-500 mb-4">
            PDFs, images, documents — max 5 files
          </p>

          <button
            onClick={handleFileSelect}
            disabled={uploadedFiles.length >= maxFiles}
            className="px-6 py-2 border rounded-lg text-sm hover:bg-gray-50 disabled:opacity-50"
          >
            Select Files
          </button>

          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept=".pdf,.doc,.docx,.txt,.jpg,.jpeg,.png"
            onChange={handleFileChange}
            className="hidden"
          />

          <p className="text-xs text-gray-500 mt-4">
            {uploadedFiles.length} / {maxFiles} files uploaded
          </p>

          {/* Uploaded files list */}
          {uploadedFiles.length > 0 && (
            <ul className="mt-4 w-full text-left text-sm">
              {uploadedFiles.map((file, index) => (
                <li
                  key={index}
                  className="flex justify-between items-center py-2 border border-gray-200 my-2 p-2 rounded-lg bg-white"
                >
                  <span className="truncate">{file.name}</span>
                  <button
                    onClick={() => removeFile(index)}
                    className="text-red-500 text-xs"
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </Modal>
  );
};

export default UploadDocumentsModal;
