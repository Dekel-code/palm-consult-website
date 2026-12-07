export default function TextUnderline({ children, color = 'currentColor', strokeWidth = 4 }) {
  return (
    <span className="text-highlight">
      {children}
      <svg
        className="text-highlight-svg"
        viewBox="0 0 200 18"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M 2 11 Q 100 5 198 11"
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="square"
        />
      </svg>
    </span>
  );
}
