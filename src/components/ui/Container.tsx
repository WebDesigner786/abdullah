import React from 'react';

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const Container: React.FC<ContainerProps> = ({
  children,
  className = '',
  ...props
}) => {
  return (
    <div
      className={`mx-auto w-full max-w-[1200px] px-5 lg:px-8 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
