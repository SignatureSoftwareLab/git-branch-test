"use client";
import { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  className?: string;
  bgColor?: string;
  bgImage?: string;
  fullWidth?: boolean;
}

export default function Container({
  children,
  className = "",
  bgColor,
  bgImage,
  fullWidth = false,
}: ContainerProps) {
  const containerStyle = {
    ...(bgColor && { backgroundColor: bgColor }),
    ...(bgImage && { backgroundImage: `url(${bgImage})` }),
  };

  return (
    <div
      className={`container ${fullWidth ? "full-width" : ""} ${className}`}
      style={containerStyle}
    >
      {children}
      <style jsx>{`
        .container {
          width: 100%;
          max-width: 1100px;
          margin: 0 auto;
          padding: 0 20px;
        }

        .container.full-width {
          max-width: 100%;
        }

        @media (max-width: 768px) {
          .container {
            padding: 0 15px;
          }
        }
      `}</style>
    </div>
  );
}
