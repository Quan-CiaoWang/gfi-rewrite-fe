import React from "react";
import { BlockNoteEditor } from "@blocknote/core";
import { BlockNoteView } from "@blocknote/mantine";
import "../styles.css";
import "@blocknote/mantine/style.css";
import "@blocknote/core/fonts/inter.css";

interface EditorProps {
  editor: BlockNoteEditor;
}

const Editor: React.FC<EditorProps> = ({ editor }) => (
  <div className="h-full px-0 lg:px-40 pt-10">
    <BlockNoteView editor={editor} theme="light" />
  </div>
);

export default Editor;
