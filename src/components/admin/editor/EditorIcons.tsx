import type { ReactNode } from "react";

export type EditorIconName =
  | "arrowLeft"
  | "bold"
  | "italic"
  | "underline"
  | "strike"
  | "bulletList"
  | "orderedList"
  | "quote"
  | "code"
  | "divider"
  | "alignLeft"
  | "alignCenter"
  | "alignRight"
  | "alignJustify"
  | "link"
  | "unlink"
  | "undo"
  | "redo"
  | "image"
  | "youtube"
  | "close"
  | "check"
  | "upload"
  | "library"
  | "trash";

const icons: Record<EditorIconName, ReactNode> = {
  arrowLeft: <path d="M19 12H5m0 0 6-6m-6 6 6 6" />,
  bold: (
    <path d="M7 4.5h5.2a3.75 3.75 0 0 1 0 7.5H7v-7.5Zm0 7.5h6a4 4 0 0 1 0 8H7V12Z" />
  ),
  italic: <path d="M10 4.5h7M7 19.5h7M14.5 4.5l-5 15" />,
  underline: (
    <>
      <path d="M7 4.5v6a5 5 0 0 0 10 0v-6" />
      <path d="M5.5 20h13" />
    </>
  ),
  strike: (
    <>
      <path d="M5 12h14" />
      <path d="M8 7.5c.4-1.6 1.9-2.7 4.2-2.7 2 0 3.4.8 4 2.2" />
      <path d="M16 16.5c-.5 1.7-2 2.7-4.2 2.7-2.2 0-3.7-.8-4.3-2.3" />
    </>
  ),
  bulletList: (
    <>
      <path d="M9.5 6h10M9.5 12h10M9.5 18h10" />
      <circle cx="4.75" cy="6" r="1" fill="currentColor" stroke="none" />
      <circle cx="4.75" cy="12" r="1" fill="currentColor" stroke="none" />
      <circle cx="4.75" cy="18" r="1" fill="currentColor" stroke="none" />
    </>
  ),
  orderedList: (
    <>
      <path d="M3.5 4.5h2v5M3.25 9.5h2.5M3.4 14.5c.3-1 .9-1.5 1.8-1.5 1 0 1.7.7 1.7 1.6 0 1.4-3.5 2.2-3.5 4.4h3.7M12.5 6h8M12.5 12h8M12.5 18h8" />
    </>
  ),
  quote: (
    <>
      <path d="M5.5 7.5H10V12H6v1.5c0 1.4.5 2.4 1.5 3M14 7.5h4.5V12H14.5v1.5c0 1.4.5 2.4 1.5 3" />
    </>
  ),
  code: <path d="m9 7-5 5 5 5M15 7l5 5-5 5" />,
  divider: <path d="M4 12h16" />,
  alignLeft: <path d="M4 6h16M4 10h10M4 14h16M4 18h10" />,
  alignCenter: <path d="M4 6h16M7 10h10M4 14h16M7 18h10" />,
  alignRight: <path d="M4 6h16M10 10h10M4 14h16M10 18h10" />,
  alignJustify: <path d="M4 6h16M4 10h16M4 14h16M4 18h16" />,
  link: (
    <>
      <path d="M10.5 13.5a4 4 0 0 0 5.7 0l2.1-2.1a4 4 0 0 0-5.7-5.7L11.4 7" />
      <path d="M13.5 10.5a4 4 0 0 0-5.7 0l-2.1 2.1a4 4 0 0 0 5.7 5.7l1.2-1.2" />
    </>
  ),
  unlink: (
    <>
      <path d="M9 15l-2 2a3 3 0 0 1-4-4l2-2M15 9l2-2a3 3 0 0 1 4 4l-2 2" />
      <path d="m4 4 16 16" />
    </>
  ),
  undo: <path d="M9 5 4 10l5 5M4 10h10a5 5 0 0 1 0 10h-3" />,
  redo: <path d="m15 5 5 5-5 5M20 10H10a5 5 0 0 0 0 10h3" />,
  image: (
    <>
      <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" />
      <circle cx="8.5" cy="9.5" r="1.25" />
      <path d="m4.5 17 4.5-4.5 3 3L15.5 12l4 4.5" />
    </>
  ),
  youtube: (
    <>
      <rect x="3" y="5.5" width="18" height="13" rx="3" />
      <path d="m10.25 9.5 4.5 2.5-4.5 2.5v-5Z" fill="currentColor" stroke="none" />
    </>
  ),
  close: <path d="m6 6 12 12M18 6 6 18" />,
  check: <path d="m5 12.5 4 4L19 6.5" />,
  upload: (
    <>
      <path d="M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5" />
      <path d="M4.5 15v2.5A1.5 1.5 0 0 0 6 19h12a1.5 1.5 0 0 0 1.5-1.5V15" />
    </>
  ),
  library: (
    <>
      <rect x="3.5" y="3.5" width="7" height="7" rx="1.25" />
      <rect x="13.5" y="3.5" width="7" height="7" rx="1.25" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="1.25" />
      <rect x="13.5" y="13.5" width="7" height="7" rx="1.25" />
    </>
  ),
  trash: (
    <>
      <path d="M4.5 7h15M9 7V4.5h6V7M6.5 7l1 12.5h9l1-12.5" />
      <path d="M10 10.5v5.5M14 10.5v5.5" />
    </>
  ),
};

export function EditorIcon({
  name,
  className,
}: {
  name: EditorIconName;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {icons[name]}
    </svg>
  );
}
