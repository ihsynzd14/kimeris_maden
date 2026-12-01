import type { JSONContent } from "@tiptap/core";
import { Fragment, type CSSProperties, type ReactNode } from "react";

const ALIGNMENTS = new Set(["left", "center", "right", "justify"]);
const SAFE_HREF = /^(https?:\/\/|mailto:|tel:|#|\/)/i;
const SAFE_MEDIA = /^(https?:\/\/|\/\/|\/)/i;

function safeHref(value: unknown) {
  if (typeof value !== "string") return null;
  return SAFE_HREF.test(value.trim()) ? value.trim() : null;
}

function safeMedia(value: unknown) {
  if (typeof value !== "string") return null;
  return SAFE_MEDIA.test(value.trim()) ? value.trim() : null;
}

function textContent(node: JSONContent | null | undefined): string {
  if (!node) return "";
  if (node.type === "text") return node.text ?? "";
  return (node.content ?? []).map((child) => textContent(child)).join("");
}

function alignmentStyle(node: JSONContent): CSSProperties | undefined {
  const value = node.attrs?.textAlign;
  if (typeof value !== "string" || !ALIGNMENTS.has(value)) return undefined;
  return { textAlign: value as CSSProperties["textAlign"] };
}

function renderText(node: JSONContent, key: string): ReactNode {
  let value: ReactNode = node.text ?? "";

  node.marks?.forEach((mark, index) => {
    const markKey = `${key}-mark-${index}`;

    switch (mark.type) {
      case "bold":
        value = <strong key={markKey}>{value}</strong>;
        break;
      case "italic":
        value = <em key={markKey}>{value}</em>;
        break;
      case "underline":
        value = <u key={markKey}>{value}</u>;
        break;
      case "strike":
        value = <s key={markKey}>{value}</s>;
        break;
      case "code":
        value = <code key={markKey}>{value}</code>;
        break;
      case "link": {
        const href = safeHref(mark.attrs?.href);
        if (!href) break;
        const external = /^https?:\/\//i.test(href);
        value = (
          <a
            key={markKey}
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer nofollow" : undefined}
          >
            {value}
          </a>
        );
        break;
      }
      default:
        break;
    }
  });

  return <Fragment key={key}>{value}</Fragment>;
}

function youtubeId(value: unknown) {
  if (typeof value !== "string") return null;

  const patterns = [
    /(?:youtube\.com\/watch\?(?:.*&)?v=)([a-zA-Z0-9_-]{11})/,
    /(?:youtu\.be\/)([a-zA-Z0-9_-]{11})/,
    /(?:youtube\.com\/(?:embed|shorts|live)\/)([a-zA-Z0-9_-]{11})/,
    /(?:youtube-nocookie\.com\/embed\/)([a-zA-Z0-9_-]{11})/,
  ];

  for (const pattern of patterns) {
    const match = value.match(pattern);
    if (match?.[1]) return match[1];
  }

  return null;
}

function RenderNode({ node, path }: { node: JSONContent; path: string }) {
  const children = node.content?.map((child, index) => (
    <RenderNode key={`${path}-${index}`} node={child} path={`${path}-${index}`} />
  ));

  switch (node.type) {
    case "text":
      return renderText(node, path);

    case "paragraph":
      return <p style={alignmentStyle(node)}>{children}</p>;

    case "heading": {
      const level = Number(node.attrs?.level);
      return level === 3 ? (
        <h3 style={alignmentStyle(node)}>{children}</h3>
      ) : (
        <h2 style={alignmentStyle(node)}>{children}</h2>
      );
    }

    case "bulletList":
      return <ul>{children}</ul>;

    case "orderedList":
      return <ol>{children}</ol>;

    case "listItem":
      return <li>{children}</li>;

    case "blockquote":
      return <blockquote>{children}</blockquote>;

    case "codeBlock":
      return (
        <pre>
          <code>{textContent(node)}</code>
        </pre>
      );

    case "horizontalRule":
      return <hr />;

    case "hardBreak":
      return <br />;

    case "image": {
      const src = safeMedia(node.attrs?.src);
      if (!src) return null;

      const alt =
        typeof node.attrs?.alt === "string" ? node.attrs.alt : "";
      const title =
        typeof node.attrs?.title === "string" ? node.attrs.title : "";

      return (
        <figure className="article-figure">
          {/* User-provided CMS media; next/image hosts are not configured. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={alt} loading="lazy" />
          {title && <figcaption>{title}</figcaption>}
        </figure>
      );
    }

    case "youtube": {
      const id = youtubeId(node.attrs?.src);
      if (!id) return null;

      const start = Number(node.attrs?.start);
      const params = ["rel=0"];
      if (Number.isFinite(start) && start > 0) params.push(`start=${start}`);

      return (
        <div className="article-video">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?${params.join("&")}`}
            title="YouTube videosu"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      );
    }

    default:
      return children ? <>{children}</> : null;
  }
}

export default function ArticleBody({ content }: { content: JSONContent | null }) {
  if (!content || Array.isArray(content) || content.type !== "doc") {
    return null;
  }

  return (
    <div className="article-body">
      {content.content?.map((node, index) => (
        <RenderNode key={`node-${index}`} node={node} path={`node-${index}`} />
      ))}
    </div>
  );
}
