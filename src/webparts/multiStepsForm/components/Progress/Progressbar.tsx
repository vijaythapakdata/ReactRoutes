import * as React from "react";

interface IProgressBarProps {
  step: number;     // current step number
}

const ProgressBar: React.FC<IProgressBarProps> = ({ step }) => {

  const percent = Math.min(Math.max(step * 20, 0), 100); 
  // Ensures value stays between 0–100

  return (
    <div style={{ marginBottom: 20 }}>
      {/* Progress Bar Background */}
      <div
        style={{
          height: 8,
          background: "#ddd",
          borderRadius: 4,
          overflow: "hidden"
        }}
      >
        {/* Progress Fill */}
        <div
          style={{
            width: `${percent}%`,
            height: 8,
            background: "#0078d4",
            transition: "0.4s ease"
          }}
        />
      </div>

      {/* Step Label */}
      <p style={{ marginTop: 5, fontWeight: 500 }}>
        Step {step} of 5
      </p>
    </div>
  );
};

export default ProgressBar;
