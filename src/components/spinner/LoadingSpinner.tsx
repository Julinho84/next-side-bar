import React from 'react';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex bg-background justify-center items-center h-screen w-screen opacity-90">
      <svg className='w-12 h-12 animate-spin'
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 50 50"
        width="50"
        height="50"
      >
        <circle
          cx="25"
          cy="25"
          r="20"
          fill="none"
          stroke="#4caf50"
          strokeWidth="4"
          strokeDasharray="100"
          strokeDashoffset="0"
        >
          <animate
            attributeName="stroke-dashoffset"
            from="0"
            to="100"
            dur="1s"
            repeatCount="indefinite"
          />
        </circle>
      </svg>
    </div>
  );
};

export default LoadingSpinner;