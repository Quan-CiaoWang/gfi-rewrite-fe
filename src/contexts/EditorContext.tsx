import React, { createContext, useRef, ReactNode, useEffect } from "react";
import EditorJS, { ToolConstructable } from "@editorjs/editorjs";
import Header from "@editorjs/header";
import List from "@editorjs/list";

interface EditorContextProps {
  initEditor: () => void;
  editorInstanceRef: React.MutableRefObject<EditorJS | null>;
}

export const EditorContext = createContext<EditorContextProps | undefined>(
  undefined
);

interface EditorContextProviderProps {
  children: ReactNode;
}

const EditorContextProvider: React.FC<EditorContextProviderProps> = ({
  children,
}) => {
  const editorInstanceRef = useRef<EditorJS | null>(null);

  const initEditor = () => {
    const editor = new EditorJS({
      holder: "editorjs",
      placeholder: "Let's take a note!",
      tools: {
        header: {
          class: Header as unknown as ToolConstructable,
          inlineToolbar: ["link"],
        },
        list: {
          class: List as unknown as ToolConstructable,
          inlineToolbar: true,
        },
      },
    });
    editorInstanceRef.current = editor;
  };

  useEffect(() => {
    return () => {
      if (editorInstanceRef.current) {
        editorInstanceRef.current.destroy();
        editorInstanceRef.current = null;
      }
    };
  }, []);

  return (
    <EditorContext.Provider value={{ initEditor, editorInstanceRef }}>
      {children}
    </EditorContext.Provider>
  );
};

export default EditorContextProvider;
