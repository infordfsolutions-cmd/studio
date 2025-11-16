import type { SVGProps } from "react";

export const Logo = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <title>LearnUp Logo</title>
    <path d="M12 2L3 7l9 5 9-5-9-5z" />
    <path d="M3 7v10l9 5 9-5V7" />
    <path d="M12 22V12" />
  </svg>
);
