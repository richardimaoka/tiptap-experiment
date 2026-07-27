"use client";

import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";

export default function Editor() {
  const editor = useEditor({
    extensions: [StarterKit],
    content: "<p>Hello world!</p>",
    immediatelyRender: false,
  });

  return <EditorContent editor={editor} />;
}
