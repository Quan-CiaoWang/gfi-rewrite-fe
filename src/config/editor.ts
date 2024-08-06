import EditorJS, { ToolConstructable } from "@editorjs/editorjs";
import Header from "@editorjs/header";
import List from "@editorjs/list";

export const editor = new EditorJS({
  holder: "editorjs",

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

  onReady: () => {
    console.log("Editor.js is ready to work!");
  },

  placeholder: "Let`s write an awesome story!",
});
