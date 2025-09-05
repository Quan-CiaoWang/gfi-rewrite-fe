const VITE_WSS_URL = import.meta.env.VITE_WSS_URL;


import { NavigateFunction } from "react-router-dom";
import { toast } from "../components/ui/use-toast";

export const initializeWebSocket = (
  id: string,
  editor: any,
  setIsLoading: (loading: boolean) => void,
  navigate: NavigateFunction,
  setContent: (content: string) => void
) => {
  const ws: WebSocket = new WebSocket(`${VITE_WSS_URL}/${id}`);

  let pingInterval: NodeJS.Timeout | undefined;

  ws.onopen = async () => {
    console.log(`[WebSocket] Connection established (Handshake successful) for ID: ${id}`);

    // Send a ping to the server every 10 seconds to keep the connection alive
    pingInterval = setInterval(() => {
      if (ws.readyState === WebSocket.OPEN) {
        // The server requires "title" and "link" fields in every message.
        // We'll send empty strings to satisfy the validation for ping messages.
        const pingMessage = JSON.stringify({
          message: {
            type: "ping",
            title: "",
            link: "",
          },
        });
        ws.send(pingMessage);
        console.log("[WebSocket] Sent: ping");
      }
    }, 10000);

    const searchParams = new URLSearchParams(window.location.search);
    const type = searchParams.get("type");
    const url = searchParams.get("url");
    const title = searchParams.get("title");

    if (type === "rewrite" && url && title) {
      setIsLoading(true);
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

  ws.onmessage = async (event: MessageEvent) => {
    console.log("[WebSocket] Received:", event.data);
    const data = JSON.parse(event.data);

    // Handle specific errors from the backend
    if (data.error && data.error === "No context found for the provided link.") {
      toast({
        variant: "destructive",
        title: "Error Processing Link",
        description:
          "Could not retrieve content from the provided URL. Redirecting to homepage...",
      });
      // Redirect to the homepage after a short delay
      setTimeout(() => {
        navigate("/");
      }, 3000);
      return;
    }

    // The server responds to our "ping" with a "ping" of its own.
    // We'll treat this as a "pong" to confirm the connection is alive.
    if (data.type === "ping") {
      console.log("[WebSocket] Received: ping (treated as pong)");
      return;
    }

    if (data.blog) {
      const blocks = await editor.tryParseMarkdownToBlocks(data.blog);
      console.log("[WebSocket] Parsed blocks:", blocks);
      editor.replaceBlocks(editor.document, blocks);
      setContent(data.blog);
    }
    setIsLoading(false);
  };

  ws.onclose = () => {
    console.log("[WebSocket] Connection disconnected");
    // Clear the ping interval when the connection is closed
    if (pingInterval) {
      clearInterval(pingInterval);
    }
  };

  ws.onerror = (error: Event) => {
    console.error("[WebSocket] Error:", error);
  };

  return { ws, pingInterval };
};
