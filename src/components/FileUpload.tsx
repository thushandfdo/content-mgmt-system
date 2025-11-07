import { useRef, type ChangeEvent } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { uploadFile, setError, selectContentError } from '../store/slices/contentSlice';
import type { UploadedFile } from '../types/content.types';

const FileUpload = () => {
  const dispatch = useAppDispatch();
  const error = useAppSelector(selectContentError);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Check file size (limit to 5MB for localStorage)
    if (file.size > 5 * 1024 * 1024) {
      dispatch(setError('File size must be less than 5MB'));
      return;
    }

    try {
      // Convert file to base64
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

      // Reset input
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    } catch (err) {
      dispatch(setError('Failed to upload file: ' + (err as Error).message));
    }
  };

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
    });
  };

  return (
    <div className="mb-6">
      <label className="block mb-2 text-sm font-medium text-gray-700">Upload File</label>
      <input
        ref={fileInputRef}
        type="file"
        onChange={handleFileChange}
        className="block w-full text-sm text-gray-900 border border-gray-300 rounded-lg cursor-pointer bg-gray-50 focus:outline-none p-2"
      />
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
      <p className="mt-1 text-xs text-gray-500">Maximum file size: 5MB</p>
    </div>
  );
};

export default FileUpload;
