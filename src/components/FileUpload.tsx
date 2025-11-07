import { useRef, useState, useEffect, type ChangeEvent } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  uploadFile,
  setError,
  selectContentError,
  selectAllFiles
} from '../store/slices/contentSlice';
import type { UploadedFile } from '../types/content.types';
import Button from './Button';
import { DocumentIcon } from '../assets/icons';

type FileUploadProps = {
  maxFileSize?: number; // in MB
};

const FileUpload = ({ maxFileSize = 5 }: FileUploadProps) => {
  const dispatch = useAppDispatch();
  const error = useAppSelector(selectContentError);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragActive, setIsDragActive] = useState(false);
  const existingFiles = useAppSelector(selectAllFiles);

  const [toast, setToast] = useState<{
    message: string;
    visible: boolean;
    type?: 'success' | 'warning';
  }>({
    message: '',
    visible: false,
    type: undefined
  });

  useEffect(() => {
    let t: number | undefined;
    if (toast.visible) {
      t = window.setTimeout(() => setToast({ message: '', visible: false, type: undefined }), 3000);
    }
    return () => {
      if (t) window.clearTimeout(t);
    };
  }, [toast.visible]);

  const processFile = async (file: File) => {
    // check duplicate by name+size+type
    const duplicate = existingFiles.some(
      (f) => f.name === file.name && f.size === file.size && f.type === file.type
    );
    if (duplicate) {
      setToast({ message: 'This file is already uploaded.', visible: true, type: 'warning' });
      return;
    }

    if (file.size > maxFileSize * 1024 * 1024) {
      dispatch(setError(`File size must be less than ${maxFileSize}MB`));
      return;
    }

    try {
      const base64Data = await fileToBase64(file);

      const uploadedFile: UploadedFile = {
        id: crypto.randomUUID(),
        name: file.name,
        size: file.size,
        type: file.type,
        uploadedAt: new Date().toISOString(),
        base64Data
      };

      dispatch(uploadFile(uploadedFile));

      // reset any displayed error
      dispatch(setError(''));

      // show success toast
      setToast({ message: 'File uploaded successfully.', visible: true, type: 'success' });
    } catch (err) {
      dispatch(setError('Failed to upload file: ' + (err as Error).message));
    }
  };

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    await processFile(file);

    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
    });
  };

  // Drag & drop handlers
  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(true);
  };

  const onDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
  };

  const onDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
    const file = e.dataTransfer.files?.[0];
    if (!file) return;
    await processFile(file);
  };

  return (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-2">
        <label className="block mb-4 text-md font-medium text-gray-700">Upload File</label>
        {toast.visible && (
          <div
            className={
              'inline-block px-2 py-1 rounded ' +
              (toast.type === 'success'
                ? 'bg-green-100 border border-green-300 text-green-800'
                : 'bg-yellow-100 border border-yellow-300 text-yellow-800')
            }
            role="status"
            aria-live="polite"
          >
            {toast.message}
          </div>
        )}
      </div>

      <div
        onDragOver={onDragOver}
        onDragEnter={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        className={`w-full rounded-lg p-6 flex flex-col items-center justify-center gap-3 text-center transition-border border-2 ${
          isDragActive
            ? 'border-dashed border-blue-400 bg-white'
            : 'border-dashed border-gray-300 bg-gray-50'
        }`}
      >
        <DocumentIcon className="w-10 h-10 text-gray-400" />
        <div>
          <p className="font-medium text-gray-800">Drag & drop a file here</p>
          <p className="text-xs text-gray-500">or</p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            onClick={() => fileInputRef.current?.click()}
            variant="outlined-primary"
            label="Browse files"
          />
        </div>

        <input
          ref={fileInputRef}
          type="file"
          onChange={handleFileChange}
          className="hidden"
          aria-hidden
        />
      </div>

      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
      <p className="mt-1 text-xs text-gray-500">Maximum file size: {maxFileSize}MB</p>
    </div>
  );
};

export default FileUpload;
