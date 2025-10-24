// import { ButtonProps } from "@/app/types";
// import Link from "next/link";
// // import { ButtonProps } from "@/types";

// export default function Button({
//   href,
//   children,
//   variant = "primary",
//   icon,
//   className = "",
//   onClick,
// }: ButtonProps) {
//   const buttonClass = `btn btn-${variant} ${className}`;

//   const buttonContent = (
//     <div className="button-content">
//       {icon && <span className={`icon ${icon}`}></span>}
//       <div className="btn-text-wrapper">{children}</div>
//     </div>
//   );

//   if (href) {
//     return (
//       <Link href={href} className={buttonClass}>
//         {buttonContent}
//       </Link>
//     );
//   }

//   return (
//     <button className={buttonClass} onClick={onClick}>
//       {buttonContent}
//     </button>
//   );
// }

import { ButtonProps } from "@/app/types";
import Link from "next/link";

export default function Button({
  href,
  children,
  variant = "primary",
  icon,
  className = "",
  onClick,
}: ButtonProps) {
  const buttonClass = `btn btn-${variant} ${className}`;

  const buttonContent = (
    <div className="button-content">
      {icon && <span className={`icon ${icon}`}></span>}
      <div className="btn-text-wrapper">{children}</div>
    </div>
  );

  if (href) {
    return (
      <Link href={href} className={buttonClass}>
        {buttonContent}
      </Link>
    );
  }

  return (
    <button className={buttonClass} onClick={onClick}>
      {buttonContent}
    </button>
  );
}

// Add CSS for buttons
<style jsx global>{`
  .btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 22px 44px;
    font-size: 17px;
    font-family: var(--font-montserrat);
    text-decoration: none;
    border: none;
    border-radius: 19px;
    cursor: pointer;
    transition: all 0.3s ease;
    text-align: center;
    width: 100%;
    box-shadow: 9px 10px 16px -10px rgba(255, 255, 255, 1);
    letter-spacing: 2px;
  }

  .btn-primary {
    background: linear-gradient(
      27deg,
      rgba(250, 197, 28, 1) 0%,
      rgba(243, 121, 52, 1) 100%
    );
    color: white;
    border: 2px solid rgba(250, 197, 28, 1);
  }

  .btn-secondary {
    background: linear-gradient(
      27deg,
      rgba(243, 121, 52, 1) 0%,
      rgba(250, 197, 28, 1) 100%
    );
    color: white;
    border: 2px solid rgba(243, 121, 52, 1);
  }

  .btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
  }

  .button-content {
    display: flex;
    align-items: center;
    gap: 10px;
    width: 100%;
    justify-content: center;
  }

  .btn-text-wrapper {
    display: flex;
    flex-direction: column;
    text-align: left;
  }

  .btn-main-text {
    font-weight: bold;
    font-size: 16px;
  }

  .btn-sub-text {
    font-size: 14px;
    color: rgba(255, 255, 255, 0.75);
    font-family: Arial, sans-serif;
  }

  .icon {
    font-size: 20px;
  }

  .icon.youtube::before {
    content: "▶";
  }

  .icon.whatsapp::before {
    content: "💬";
  }
`}</style>;
