import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCreateBlockNote } from "@blocknote/react";
import { generateRandomId } from "./lib/utils";
import { toast } from "./components/ui/use-toast";
import Header from "./components/Header";
import Editor from "./components/Editor";
import LoadingDialog from "./components/LoadingDialog";
import { initializeWebSocket } from "./services/websocket";
import { getRewrittenContent } from "./services/api";
import { ToastAction } from "./components/ui/toast";

function App() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [_, setContent] = useState<string>("");
  const editor = useCreateBlockNote({
    initialContent: [
      {
        type: "heading",
        content: "Welcome to the GFI Writing App!",
      },
      {
        type: "paragraph",
        content: "Press the '/' key to open the Slash Menu",
      },
      {
        type: "paragraph",
        content: "It's been replaced with a custom component",
      },
      {
        type: "paragraph",
      },
    ],
  });

  const initializeEditor = async () => {
    const searchParams = new URLSearchParams(window.location.search);
    const type = searchParams.get("type");
    const blog_id = searchParams.get("blog_id");

    if (type === "view" && blog_id) {
      setIsLoading(true);
      try {
        const result = await getRewrittenContent(blog_id);
        if (result) {
          const blocks = await editor.tryParseMarkdownToBlocks(
            result.data.blog
          );
          editor.replaceBlocks(editor.document, blocks);
        }
      } catch (error) {
        console.error("Unable to generate AI content:", error);
        toast({
          variant: "destructive",
          title: "Uh oh! Something went wrong.",
          description: "There was a problem with your AI re-write request.",
          action: (
            <ToastAction altText="Try again" onClick={initializeEditor}>
              Try again
            </ToastAction>
          ),
        });
      } finally {
        setIsLoading(false);
      }
    }
  };

  useEffect(() => {
    initializeEditor();
  }, []);

  useEffect(() => {
    const id = generateRandomId(10);
    // Pass the navigate function to the WebSocket initializer
    const connection = initializeWebSocket(
      id,
      editor,
      setIsLoading,
      navigate,
      setContent
    );

    return () => {
      clearInterval(connection.pingInterval);
      connection.ws.close();
    };
  }, []);

  return (
    <div className="relative h-screen">
      <LoadingDialog isLoading={isLoading} />
      <div className="flex w-full h-full">
        <div className={`flex-grow transition-margin duration-300`}>
          <Header />
          <Editor editor={editor} />
        </div>
      </div>
    </div>
  );
}

export default App;
