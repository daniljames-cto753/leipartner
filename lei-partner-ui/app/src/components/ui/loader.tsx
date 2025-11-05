import React, { FC } from "react";

interface LoaderProps {
  loading: boolean;
  size?: number;
}

const Loader: FC<LoaderProps> = ({ loading, size = 50 }) => {
  if (!loading) return null;

  return (
    <div
      className="loader"
      style={{
        width: `${size}px`,
        height: `${size}px`,
        border: "5px solid #01AC6A",
        borderTop: "5px solid transparent",
        borderRadius: "50%",
        animation: "spin 1s linear infinite",
      }}
    >
      <style jsx>{`
        @keyframes spin {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
};

export default Loader;
