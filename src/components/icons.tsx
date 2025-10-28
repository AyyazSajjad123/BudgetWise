import type { SVGProps } from "react";

export function BudgetWiseLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      width={props.width || "1.5rem"}
      height={props.height || "1.5rem"}
      {...props}
    >
      <path fill="none" d="M0 0h256v256H0z" />
      <path
        fill="currentColor"
        d="M208 80h-5.1C197.3 51.4 177.2 32 152 32c-20.3 0-37.7 13.4-43.2 32H32a16 16 0 0 0-16 16v128a16 16 0 0 0 16 16h176a16 16 0 0 0 16-16V96a16 16 0 0 0-16-16Zm-56 0c7.8 0 14.5 4.3 18 10.8a12 12 0 0 1-22.1-4.2C149.2 82.5 150.5 80 152 80Zm-60 88a12 12 0 1 1 12 12 12 12 0 0 1-12-12Z"
      />
    </svg>
  );
}
