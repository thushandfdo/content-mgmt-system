import React, { type ReactNode } from 'react';

interface ChipProps {
  icon: ReactNode;
  value: string;
  variant?: 'default' | 'primary' | 'secondary';
}

const Chip: React.FC<ChipProps> = ({
  icon,
  value,
  variant = 'default'
}) => {
  const variantClasses = {
    default: 'bg-gray-100 text-gray-700 border-gray-200',
    primary: 'bg-blue-50 text-blue-700 border-blue-200',
    secondary: 'bg-purple-50 text-purple-700 border-purple-200',
  };

  return (
    <div
      className={`
        inline-flex flex items-center gap-2 p-1 rounded-lg border
        ${variantClasses[variant]}
      `}
    >
      <span className="flex-shrink-0">{icon}</span>
      <span className="text-xs font-semibold">{value}</span>
    </div>
  );
};

export default Chip;
