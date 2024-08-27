import { useEffect, useState } from "react";
import { Icon } from "@/components/Icon";
import "@blocknote/mantine/style.css";
import "@blocknote/core/fonts/inter.css";
import { useCreateBlockNote } from "@blocknote/react";
import { BlockNoteView } from "@blocknote/mantine";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
} from "./components/ui/alert-dialog";
import { generateRandomId } from "./lib/utils";
import { ToastAction } from "./components/ui/toast";
import { toast } from "./components/ui/use-toast";
import "./styles.css";
import { Button } from "./components/ui/button";

const API_URL = import.meta.env.VITE_API_URL;
const VITE_WSS_URL = import.meta.env.VITE_WSS_URL;

function App() {
  const [isLoading, setIsLoading] = useState<boolean>(false);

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

  const getRewrittenContent = async (id: string) => {
    const response = await fetch(API_URL + `/rewritten-blogs/${id}`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    });

    return await response.json();
  };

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
    // Generate WebSocket
    const id = generateRandomId(10);
    const ws: WebSocket = new WebSocket(`${VITE_WSS_URL}/${id}`);

    // Handle when connection is opened
    ws.onopen = async () => {
      console.log("WebSocket connected");

      const searchParams = new URLSearchParams(window.location.search);
      const type = searchParams.get("type");
      const url = searchParams.get("url");
      const title = searchParams.get("title");

      if (type === "rewrite" && url && title) {
        setIsLoading(true);
        // Use the ws instance directly instead of calling sendMessage
        if (ws.readyState === WebSocket.OPEN) {
          const content = JSON.stringify({
            message: {
              title,
              link: url,
            },
          });
          ws.send(content);
        } else {
          console.error("WebSocket is not open");
        }
      } else {
        setIsLoading(false);
      }
    };

    // Handle date get from the server
    ws.onmessage = async (event: MessageEvent) => {
      const data = JSON.parse(event.data);

      const blocks = await editor.tryParseMarkdownToBlocks(data.blog);
      editor.replaceBlocks(editor.document, blocks);

      setIsLoading(false);
    };

    // Handle when close
    ws.onclose = () => {
      console.log("WebSocket disconnected");
    };

    // Handle when eror
    ws.onerror = (error: Event) => {
      console.error("WebSocket error:", error);
    };

    // Close websocket on unmount
    return () => {
      ws.close();
    };
  }, []);

  return (
    <div className="relative h-screen">
      <AlertDialog open={isLoading}>
        <AlertDialogContent className="flex items-center justify-center">
          <Icon name="LoaderPinwheel" className="animate-spin w-6 h-6" />
          <AlertDialogHeader>
            <AlertDialogTitle>AI is doing is job...</AlertDialogTitle>
          </AlertDialogHeader>
        </AlertDialogContent>
      </AlertDialog>
      <div className="flex w-full h-full">
        <div className={`flex-grow transition-margin duration-300`}>
          <header className="sticky top-0 z-10 w-full border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
            <div className="flex py-2 px-4 items-center justify-between">
              <div className="flex items-center gap-4">
                <Button>Rewrite by URL</Button>
              </div>

              <img src="/gfi-logo.png" className="h-10" />
              <div />
            </div>
          </header>
          <div className="h-full px-0 lg:px-40 pt-10">
            <BlockNoteView editor={editor} theme="light"></BlockNoteView>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
