const VITE_WSS_URL = import.meta.env.VITE_WSS_URL;

export const initializeWebSocket = (
  id: string,
  editor: any,
  setIsLoading: (loading: boolean) => void
) => {
  const ws: WebSocket = new WebSocket(`${VITE_WSS_URL}/${id}`);

  ws.onopen = async () => {
    console.log("WebSocket connected");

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
    const data = JSON.parse(event.data);

    const blocks = await editor.tryParseMarkdownToBlocks(data.blog);
    editor.replaceBlocks(editor.document, blocks);

    setIsLoading(false);
  };

  ws.onclose = () => {
    console.log("WebSocket disconnected");
  };

  ws.onerror = (error: Event) => {
    console.error("WebSocket error:", error);
  };

  return ws;
};
