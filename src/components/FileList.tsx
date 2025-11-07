import { useAppDispatch, useAppSelector } from '../store/hooks';
import { deleteFile, clearAllFiles, selectAllFiles } from '../store/slices/contentSlice';
import Chip from './Chip';
import { useState } from 'react';
import Modal from './Modal';
import type { UploadedFile } from '../types/content.types';
import Button, { type ButtonVariant } from './Button';
import { DocumentIcon, FolderIcon, CalendarIcon, ClockIcon, BadgeIcon } from '../assets/icons';

type ConfirmStateProps = {
  open: boolean;
  mode?: 'delete' | 'clear';
  id?: string;
  title?: string;
  message?: string;
  confirmVariant?: ButtonVariant;
  confirmLabel?: string;
};

const FileList = () => {
  const dispatch = useAppDispatch();
  const files = useAppSelector(selectAllFiles);
  const [confirmState, setConfirmState] = useState<ConfirmStateProps>({ open: false });

  const openDeleteConfirm = (file: UploadedFile) => {
    setConfirmState({
      open: true,
      mode: 'delete',
      id: file.id,
      title: 'Delete file',
      message: `Are you sure you want to delete "${file.name}"? This action cannot be undone.`,
      confirmVariant: 'outlined-danger',
      confirmLabel: 'Delete'
    });
  };

  const openClearConfirm = () => {
    setConfirmState({
      open: true,
      mode: 'clear',
      title: 'Clear all files',
      message: 'Are you sure you want to delete all files? This action cannot be undone.',
      confirmVariant: 'primary',
      confirmLabel: 'Clear All'
    });
  };

  const handleConfirm = () => {
    if (confirmState.mode === 'delete' && confirmState.id) {
      dispatch(deleteFile(confirmState.id));
    }
    if (confirmState.mode === 'clear') {
      dispatch(clearAllFiles());
    }
    setConfirmState({ open: false });
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
  };

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const formatTime = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleDownload = (file: UploadedFile) => {
    const link = document.createElement('a');
    link.href = file.base64Data;
    link.download = file.name;
    link.click();
  };

  if (files.length === 0) {
    return (
      <div className="text-center p-8 text-gray-500">
        <DocumentIcon className="w-16 h-16 mx-auto mb-4 opacity-50" />
        <p className="text-lg">No files uploaded yet</p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">
          Uploaded Files <span className="text-gray-500">({files.length})</span>
        </h2>
        <Button label="Clear All" onClick={openClearConfirm} variant="primary" />
      </div>

      <div className="space-y-4">
        {files.map((file) => (
          <div
            key={file.id}
            className="border border-gray-200 rounded-xl p-5 hover:shadow-lg transition bg-white"
          >
            {/* File Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <DocumentIcon className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 text-lg">{file.name}</h3>
                </div>
              </div>

              <div className="flex gap-2">
                <Button
                  label="Download"
                  onClick={() => handleDownload(file)}
                  variant="outlined-primary"
                />
                <Button
                  label="Delete"
                  onClick={() => openDeleteConfirm(file)}
                  variant="outlined-danger"
                />
              </div>
            </div>

            {/* Content Detail Chips */}
            <div className="flex flex-wrap gap-3">
              <Chip
                icon={<FolderIcon className="w-5 h-5" />}
                value={formatFileSize(file.size)}
                variant="primary"
              />

              <Chip
                icon={<CalendarIcon className="w-5 h-5" />}
                value={formatDate(file.uploadedAt)}
                variant="default"
              />

              <Chip
                icon={<ClockIcon className="w-5 h-5" />}
                value={formatTime(file.uploadedAt)}
                variant="default"
              />

              {file.type && (
                <Chip
                  icon={<BadgeIcon className="w-5 h-5" />}
                  value={file.type.split('/')[1]?.toUpperCase() || 'Unknown'}
                  variant="primary"
                />
              )}
            </div>
          </div>
        ))}
      </div>
      <Modal
        isOpen={confirmState.open}
        title={confirmState.title}
        message={confirmState.message}
        confirmLabel={confirmState.confirmLabel}
        cancelLabel="Cancel"
        onConfirm={handleConfirm}
        onCancel={() => setConfirmState({ open: false })}
        confirmVariant={confirmState.confirmVariant}
      />
    </div>
  );
};

export default FileList;
