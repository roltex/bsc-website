"use client";

import { useContent } from "@/components/providers/content-provider";
import type { RichTextSource } from "@/components/editor/rich-text-source";
import Link from "@tiptap/extension-link";
import Placeholder from "@tiptap/extension-placeholder";
import Underline from "@tiptap/extension-underline";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import {
  Bold,
  Heading2,
  Italic,
  Link2,
  List,
  ListOrdered,
  Quote,
  Redo2,
  Strikethrough,
  Undo2,
} from "lucide-react";
import { useEffect, useRef } from "react";

type Props = {
  source: RichTextSource;
  className?: string;
  placeholder?: string;
  minHeight?: number;
};

export function RichTextField({
  source,
  className = "",
  placeholder = "Write…",
  minHeight = 140,
}: Props) {
  const {
    textForBlock,
    textForWidgetField,
    updateBlockLocale,
    updateWidgetFieldLocale,
  } = useContent();
  const debounceRef = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );

  const initial =
    source.type === "path"
      ? textForBlock(source.path) || "<p></p>"
      : textForWidgetField(source.id, source.field) || "<p></p>";

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3] },
      }),
      Underline,
      Link.configure({
        openOnClick: false,
        HTMLAttributes: { class: "text-accent underline" },
      }),
      Placeholder.configure({ placeholder }),
    ],
    content: initial,
    immediatelyRender: false,
    editorProps: {
      attributes: {
        class:
          "prose prose-sm max-w-none dark:prose-invert focus:outline-none px-3 py-2 min-h-[inherit]",
      },
    },
    onUpdate: ({ editor }) => {
      const html = editor.getHTML();
      if (debounceRef.current) clearTimeout(debounceRef.current);
      debounceRef.current = setTimeout(() => {
        if (source.type === "path") {
          updateBlockLocale(source.path, html);
        } else {
          updateWidgetFieldLocale(source.id, source.field, html);
        }
      }, 200);
    },
  });

  useEffect(() => {
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, []);

  function setLink() {
    if (!editor) return;
    const prev = editor.getAttributes("link").href as string | undefined;
    const url = window.prompt("Link URL", prev ?? "https://");
    if (url === null) return;
    if (url === "") {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();
      return;
    }
    editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
  }

  const btn =
    "rounded-md p-1.5 text-muted hover:bg-accent-soft hover:text-foreground disabled:opacity-40";

  return (
    <div
      className={`rounded-2xl border border-dashed border-accent/40 bg-background/80 ${className}`}
      style={{ minHeight }}
    >
      <div className="flex flex-wrap gap-0.5 border-b border-border p-1.5">
        <button
          type="button"
          className={btn}
          onClick={() => editor?.chain().focus().toggleBold().run()}
          title="Bold"
        >
          <Bold className="h-4 w-4" />
        </button>
        <button
          type="button"
          className={btn}
          onClick={() => editor?.chain().focus().toggleItalic().run()}
          title="Italic"
        >
          <Italic className="h-4 w-4" />
        </button>
        <button
          type="button"
          className={btn}
          onClick={() => editor?.chain().focus().toggleUnderline().run()}
          title="Underline"
        >
          <span className="text-xs font-semibold underline">U</span>
        </button>
        <button
          type="button"
          className={btn}
          onClick={() => editor?.chain().focus().toggleStrike().run()}
          title="Strikethrough"
        >
          <Strikethrough className="h-4 w-4" />
        </button>
        <button
          type="button"
          className={btn}
          onClick={() =>
            editor?.chain().focus().toggleHeading({ level: 2 }).run()
          }
          title="Heading"
        >
          <Heading2 className="h-4 w-4" />
        </button>
        <button
          type="button"
          className={btn}
          onClick={() => editor?.chain().focus().toggleBulletList().run()}
          title="Bullet list"
        >
          <List className="h-4 w-4" />
        </button>
        <button
          type="button"
          className={btn}
          onClick={() => editor?.chain().focus().toggleOrderedList().run()}
          title="Numbered list"
        >
          <ListOrdered className="h-4 w-4" />
        </button>
        <button
          type="button"
          className={btn}
          onClick={() => editor?.chain().focus().toggleBlockquote().run()}
          title="Quote"
        >
          <Quote className="h-4 w-4" />
        </button>
        <button type="button" className={btn} onClick={setLink} title="Link">
          <Link2 className="h-4 w-4" />
        </button>
        <button
          type="button"
          className={btn}
          onClick={() => editor?.chain().focus().undo().run()}
          title="Undo"
        >
          <Undo2 className="h-4 w-4" />
        </button>
        <button
          type="button"
          className={btn}
          onClick={() => editor?.chain().focus().redo().run()}
          title="Redo"
        >
          <Redo2 className="h-4 w-4" />
        </button>
      </div>
      <div style={{ minHeight: minHeight - 48 }}>
        <EditorContent editor={editor} />
      </div>
    </div>
  );
}
