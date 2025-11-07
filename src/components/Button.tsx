import React from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'outlined-primary' | 'outlined-danger';

type Props = {
  label: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  variant?: ButtonVariant;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
  disabled?: boolean;
};

const base =
  'px-4 py-2 rounded-lg transition text-sm font-medium inline-flex items-center justify-center';

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-red-500 text-white hover:bg-red-600',
  secondary: 'bg-gray-600 text-white hover:bg-gray-700',
  'outlined-primary': 'bg-transparent border border-blue-500 text-blue-500 hover:bg-blue-50',
  'outlined-danger': 'bg-transparent border border-red-500 text-red-500 hover:bg-red-50'
};

const Button: React.FC<Props> = ({
  label,
  onClick,
  variant = 'outlined-primary',
  type = 'button',
  className = '',
  disabled = false
}) => {
  const classes = `${base} ${variantClasses[variant]} ${className}`.trim();

  return (
    <button type={type} onClick={onClick} className={classes} disabled={disabled}>
      {label}
    </button>
  );
};

export default Button;
