
import LocalizedText from "../common/LocalizedText";
import { useEffect, useRef } from "react";
import {
  Bold,
  Italic,
  Underline,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Quote,
  Link2,
  Undo2,
  Redo2,
  Pilcrow,
} from "lucide-react";

const allowedTags = new Set([
  "P",
  "DIV",
  "BR",
  "H2",
  "H3",
  "H4",
  "STRONG",
  "B",
  "EM",
  "I",
  "U",
  "UL",
  "OL",
  "LI",
  "BLOCKQUOTE",
  "A",
]);

export function sanitizeArticleHtml(value = "") {
  if (typeof window === "undefined" || !value) return value || "";

  const doc = new DOMParser().parseFromString(String(value), "text/html");

  const clean = (node) => {
    [...node.childNodes].forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) return;

      if (child.nodeType !== Node.ELEMENT_NODE) {
        child.remove();
        return;
      }

      if (!allowedTags.has(child.tagName)) {
        clean(child);
        child.replaceWith(...child.childNodes);
        return;
      }

      const originalHref =
        child.tagName === "A" ? child.getAttribute("href") : null;

      [...child.attributes].forEach((attr) => {
        child.removeAttribute(attr.name);
      });

      if (
        child.tagName === "A" &&
        originalHref &&
        /^(https?:|mailto:)/i.test(originalHref)
      ) {
        child.setAttribute("href", originalHref);
        child.setAttribute("target", "_blank");
        child.setAttribute("rel", "noopener noreferrer");
      }

      clean(child);
    });
  };

  clean(doc.body);
  return doc.body.innerHTML;
}

export default function RichTextEditor({
  value = "",
  onChange,
  placeholder = "Write your article...",
}) {
  const editorRef = useRef(null);
  const selectionRef = useRef(null);
  const lastEmittedRef = useRef(null);

  // Update editor only when content changes externally.
  // This prevents typing and deleting from being interrupted.
  useEffect(() => {
    const editor = editorRef.current;
    if (!editor) return;

    const cleanValue = sanitizeArticleHtml(value);

    if (
      cleanValue !== editor.innerHTML &&
      cleanValue !== lastEmittedRef.current
    ) {
      editor.innerHTML = cleanValue;
    }
  }, [value]);

  const saveSelection = () => {
    const editor = editorRef.current;
    const selection = window.getSelection();

    if (
      editor &&
      selection &&
      selection.rangeCount > 0 &&
      editor.contains(selection.anchorNode) &&
      editor.contains(selection.focusNode)
    ) {
      selectionRef.current = selection.getRangeAt(0).cloneRange();
    }
  };

  const restoreSelection = () => {
    const editor = editorRef.current;
    const range = selectionRef.current;

    if (!editor || !range || !editor.contains(range.commonAncestorContainer)) {
      return false;
    }

    editor.focus();

    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);

    return true;
  };

  const handleInput = () => {
    const editor = editorRef.current;
    if (!editor) return;

    const cleanHtml = sanitizeArticleHtml(editor.innerHTML);

    lastEmittedRef.current = cleanHtml;
    onChange?.(cleanHtml);
    saveSelection();
  };

  const runCommand = (command, commandValue = null) => {
    const editor = editorRef.current;
    if (!editor) return;

    editor.focus();
    restoreSelection();

    document.execCommand(command, false, commandValue);

    saveSelection();
    handleInput();
  };

  const addLink = () => {
    const url = window.prompt("Enter the full link (https://...):");

    if (url && /^https?:\/\//i.test(url)) {
      runCommand("createLink", url);
    }
  };

  const buttons = [
    [Bold, "Bold", () => runCommand("bold")],
    [Italic, "Italic", () => runCommand("italic")],
    [Underline, "Underline", () => runCommand("underline")],
    [Heading2, "Heading", () => runCommand("formatBlock", "h2")],
    [Heading3, "Subheading", () => runCommand("formatBlock", "h3")],
    [Pilcrow, "Paragraph", () => runCommand("formatBlock", "p")],
    [List, "Bullet list", () => runCommand("insertUnorderedList")],
    [ListOrdered, "Numbered list", () => runCommand("insertOrderedList")],
    [Quote, "Quote", () => runCommand("formatBlock", "blockquote")],
    [Link2, "Add link", addLink],
    [Undo2, "Undo", () => runCommand("undo")],
    [Redo2, "Redo", () => runCommand("redo")],
  ];

  return (
    <div className="mt-1 overflow-hidden rounded-xl border border-[#EEDDE4] bg-white focus-within:border-[#F18AAF] focus-within:ring-2 focus-within:ring-[#FCE4EB]">
      {/* Toolbar */}
      <div className="flex flex-wrap gap-1 border-b border-[#F1E3E9] bg-[#FFFAFC] p-2">
        {buttons.map(([Icon, label, action]) => (
          <button
            key={label}
            type="button"
            title={label}
            aria-label={label}
            onMouseDown={(e) => {
              // Keep editor focus and selected text when clicking toolbar.
              e.preventDefault();
              saveSelection();
            }}
            onClick={action}
            className="rounded-lg p-2 text-[#80596B] transition hover:bg-[#FCE4EC] hover:text-[#C52D68]"
          >
            <Icon size={16} />
          </button>
        ))}
      </div>

      {/* Editable article area */}
      <div
        ref={editorRef}
        contentEditable={true}
        suppressContentEditableWarning
        role="textbox"
        aria-multiline="true"
        data-placeholder={placeholder}
        onInput={handleInput}
        onKeyUp={saveSelection}
        onMouseUp={saveSelection}
        onFocus={saveSelection}
        className="article-rich-editor min-h-[280px] max-h-[560px] overflow-y-auto px-4 py-3 text-sm leading-7 text-[#493740] outline-none"
      />

      <div className="border-t border-[#F5EAF0] px-3 py-2 text-[11px] text-[#9A8790]">
        <LocalizedText text={"Select text to format it. You can add headings, bold text, lists,\n        quotes and links."} leading={""} trailing={" "} /></div>

      <style>{`
        .article-rich-editor:empty:before {
          content: attr(data-placeholder);
          color: #B39FA8;
          pointer-events: none;
        }

        .article-rich-editor h2 {
          font-size: 1.35rem;
          font-weight: 700;
          line-height: 1.4;
          margin: 1rem 0 .45rem;
          color: #30242A;
        }

        .article-rich-editor h3 {
          font-size: 1.12rem;
          font-weight: 700;
          line-height: 1.5;
          margin: .8rem 0 .35rem;
          color: #493740;
        }

        .article-rich-editor p,
        .article-rich-editor div {
          margin: .45rem 0;
        }

        .article-rich-editor ul {
          list-style: disc;
          padding-left: 1.5rem;
          margin: .5rem 0;
        }

        .article-rich-editor ol {
          list-style: decimal;
          padding-left: 1.5rem;
          margin: .5rem 0;
        }

        .article-rich-editor blockquote {
          border-left: 3px solid #E99AB5;
          padding-left: .8rem;
          color: #8A6676;
          margin: .7rem 0;
        }

        .article-rich-editor a {
          color: #C52D68;
          text-decoration: underline;
        }
      `}</style>
    </div>
  );
}
