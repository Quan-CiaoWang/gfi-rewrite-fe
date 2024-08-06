import React, { useContext, useEffect, useRef } from "react";
import { EditorContext } from "../contexts/EditorContext";

const Editor: React.FC = () => {
  const { initEditor, editorInstanceRef } = useContext(EditorContext)!;
  const editorRef = useRef<boolean>(false);

  useEffect(() => {
    if (!editorRef.current) {
      initEditor();
      editorRef.current = true;
    }
  }, [initEditor]);

  return <div id="editorjs" />;
};

export default Editor;
