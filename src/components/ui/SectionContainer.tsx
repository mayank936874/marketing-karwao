import React from 'react';

interface SectionContainerProps {
  id?: string;
  children: React.ReactNode;
  className?: string;
  surface?: 'primary' | 'secondary' | 'plum' | 'light';
  noPadding?: boolean;
}

const SURFACE_CLASSES = {
  primary: 'bg-[#100E18] text-[#F7F4F0]',
  secondary: 'bg-[#181520] text-[#F7F4F0]',
  plum: 'bg-[#25172F] text-[#F7F4F0]',
  light: 'bg-[#F5F2ED] text-[#100E18]',
};

export default function SectionContainer({
  id,
  children,
  className = '',
  surface = 'primary',
  noPadding = false,
}: SectionContainerProps) {
  return (
    <section
      id={id}
      className={`relative w-full overflow-hidden ${SURFACE_CLASSES[surface]} ${
        noPadding ? '' : 'py-20 sm:py-28 lg:py-32'
      } ${className}`}
    >
      <div className="max-w-[1500px] mx-auto px-6 sm:px-10 lg:px-14 relative z-10">
        {children}
      </div>
    </section>
  );
}
