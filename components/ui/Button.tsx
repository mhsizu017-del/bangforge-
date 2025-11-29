import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false, 
  className = '',
  ...props 
}) => {
  const baseStyles = "px-6 py-3 font-bold uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 text-sm md:text-base clip-path-slant";
  
  const variants = {
    primary: "bg-[#D93036] hover:bg-[#b02227] text-white shadow-[0_0_15px_rgba(217,48,54,0.4)] hover:shadow-[0_0_25px_rgba(217,48,54,0.6)]",
    secondary: "bg-transparent border border-white/20 text-white hover:bg-white/10 hover:border-white/40",
    outline: "border border-[#D93036] text-[#D93036] hover:bg-[#D93036] hover:text-white"
  };

  const widthStyle = fullWidth ? 'w-full' : '';

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${widthStyle} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};