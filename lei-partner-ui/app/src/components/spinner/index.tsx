import React from "react";

interface SpinnerProps {
  size?: number;
  color?: string;
}

const Spinner: React.FC<SpinnerProps> = ({
  size = 50,
  color = "text-green-500",
}) => {
  return (
    <div className="flex items-center justify-center">
      <svg
        className={`animate-spin ${color}`}
        width={size}
        height={size}
        viewBox="0 0 50 50"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Background Circle */}
        <circle
          className="stroke-current opacity-30"
          cx="25"
          cy="25"
          r="20"
          strokeWidth="5"
          fill="transparent"
        />

        {/* Animated Circle */}
        <circle
          className="stroke-current animate-dash"
          cx="25"
          cy="25"
          r="20"
          strokeWidth="5"
          strokeLinecap="round"
          fill="transparent"
        />
      </svg>

      <style>
        {`
          @keyframes dash {
            0% { stroke-dasharray: 1, 150; stroke-dashoffset: 0; }
            50% { stroke-dasharray: 90, 150; stroke-dashoffset: -35; }
            100% { stroke-dasharray: 90, 150; stroke-dashoffset: -125; }
          }
          .animate-dash {
            animation: dash 1.5s ease-in-out infinite;
          }
        `}
      </style>
    </div>
  );
};

export default Spinner;
