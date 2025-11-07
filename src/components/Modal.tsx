import React from 'react';
import Button from './Button';

type Props = {
  isOpen: boolean;
  title?: string;
  message?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
  confirmVariant?: 'primary' | 'outlined-primary' | 'outlined-danger';
};

const Modal: React.FC<Props> = ({
  isOpen,
  title = 'Confirm',
  message = '',
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  onConfirm,
  onCancel,
  confirmVariant = 'outlined-danger',
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black opacity-40" onClick={onCancel} />

      <div className="relative bg-white rounded-lg shadow-lg max-w-lg w-full p-6 mx-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">{title}</h3>
        <p className="text-sm text-gray-600 mb-6">{message}</p>

        <div className="flex justify-end gap-3">
          <Button label={cancelLabel} onClick={onCancel} variant="outlined-primary" />
          <Button label={confirmLabel} onClick={onConfirm} variant={confirmVariant} />
        </div>
      </div>
    </div>
  );
};

export default Modal;
