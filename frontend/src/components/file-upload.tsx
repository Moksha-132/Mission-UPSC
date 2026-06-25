"use client";

import { useState, useRef } from "react";
import { UploadCloud, File, X, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

export function FileUpload() {
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [success, setSuccess] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (selectedFile: File) => {
    if (selectedFile.type === "application/pdf") {
      setFile(selectedFile);
    } else {
      alert("Please upload a PDF file");
    }
  };

  const onButtonClick = () => {
    inputRef.current?.click();
  };

  const removeFile = () => {
    setFile(null);
    setProgress(0);
    setSuccess(false);
  };

  const uploadFileToServer = async () => {
    if (!file) return;
    setUploading(true);
    setProgress(10); // Start progress

    try {
      const formData = new FormData();
      formData.append("file", file);

      // We use XMLHttpRequest instead of fetch to get upload progress
      return new Promise<void>((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.open("POST", "http://localhost:8000/api/books/upload", true);
        xhr.setRequestHeader("X-API-Key", localStorage.getItem("geminiApiKey") || "");
        
        xhr.upload.onprogress = (event) => {
          if (event.lengthComputable) {
            const percentComplete = Math.round((event.loaded / event.total) * 90);
            setProgress(10 + percentComplete); // From 10% to 100%
          }
        };

        xhr.onload = () => {
          if (xhr.status >= 200 && xhr.status < 300) {
            setProgress(100);
            setUploading(false);
            setSuccess(true);
            resolve();
          } else {
            console.error("Upload failed", xhr.responseText);
            setUploading(false);
            alert("Upload failed. Please try again.");
            reject(new Error("Upload failed"));
          }
        };

        xhr.onerror = () => {
          console.error("Network error");
          setUploading(false);
          alert("Network error. Make sure the backend is running.");
          reject(new Error("Network error"));
        };

        xhr.send(formData);
      });
    } catch (error) {
      console.error(error);
      setUploading(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <AnimatePresence mode="wait">
        {!file && (
          <motion.div
            key="dropzone"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className={`relative flex flex-col items-center justify-center p-8 border-2 border-dashed rounded-2xl transition-colors ${
              dragActive
                ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
                : "border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900"
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <input
              ref={inputRef}
              type="file"
              accept="application/pdf"
              onChange={handleChange}
              className="hidden"
            />
            <div className="bg-white dark:bg-slate-800 p-4 rounded-full shadow-sm mb-4">
              <UploadCloud className="w-8 h-8 text-blue-500" />
            </div>
            <h3 className="text-lg font-semibold text-slate-700 dark:text-slate-300">
              Upload your textbook
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 mb-6 text-center">
              Drag and drop your PDF here, or click to browse files.
              Supports books up to 1000+ pages.
            </p>
            <Button onClick={onButtonClick} variant="outline" className="bg-white dark:bg-slate-800">
              Select PDF File
            </Button>
          </motion.div>
        )}

        {file && (
          <motion.div
            key="file-preview"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm"
          >
            <div className="flex items-start gap-4">
              <div className="bg-red-100 dark:bg-red-900/30 p-3 rounded-lg text-red-600 dark:text-red-400 shrink-0">
                <File className="w-6 h-6" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-semibold text-slate-700 dark:text-slate-200 truncate">
                  {file.name}
                </h4>
                <p className="text-xs text-slate-500 mt-1">
                  {(file.size / (1024 * 1024)).toFixed(2)} MB • PDF
                </p>
              </div>
              {!uploading && !success && (
                <button
                  onClick={removeFile}
                  className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md text-slate-400 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {uploading && (
              <div className="mt-6">
                <div className="flex justify-between text-xs mb-2">
                  <span className="text-slate-500 font-medium">Uploading...</span>
                  <span className="text-blue-600 font-bold">{progress}%</span>
                </div>
                <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-blue-500 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ ease: "linear" }}
                  />
                </div>
              </div>
            )}

            {success && (
              <div className="mt-6 flex items-center justify-center text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 py-3 rounded-lg border border-green-100 dark:border-green-900/30">
                <CheckCircle2 className="w-5 h-5 mr-2" />
                <span className="font-medium text-sm">Upload Complete! Processing started.</span>
              </div>
            )}

            {!uploading && !success && (
              <div className="mt-6 flex gap-3">
                <Button onClick={removeFile} variant="outline" className="flex-1">
                  Cancel
                </Button>
                <Button onClick={uploadFileToServer} className="flex-1 bg-blue-600 hover:bg-blue-700">
                  Upload Book
                </Button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
