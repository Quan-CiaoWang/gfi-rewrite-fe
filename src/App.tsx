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

const API_URL = import.meta.env.VITE_API_URL;
const VITE_WSS_URL = import.meta.env.VITE_WSS_URL;

function App() {
  // const [isCollapsed, setIsCollapsed] = useState(true);
  // const [selectedId, setSelectedId] = useState<string | null>(null);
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
  // const [historyContent, setHistoryContent] = useState<StoredContent[] | null>(
  //   null
  // );

  // const loadHistory = async () => {
  //   const history = await getAllStoredData();
  //   if (history) {
  //     setHistoryContent(history);
  //   }
  // };

  // const generateAIContent = async (title: string, url: string) => {
  //   const response = await fetch(API_URL + "/rewrite_blog", {
  //     method: "POST",
  //     // mode: "no-cors",
  //     headers: { "Content-Type": "application/json" },
  //     body: JSON.stringify({
  //       data: {
  //         title: title,
  //         link: url,
  //       },
  //     }),
  //   });

  //   if (!response.ok) {
  //     throw new Error(`HTTP error! status: ${response.status}`);
  //   }

  //   const result = await response.json();
  //   return result;
  // };

  const getRewrittenContent = async (id: string) => {
    const response = await fetch(API_URL + `/rewritten-blogs/${id}`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    });

    return await response.json();
  };

  // const newEditor = async () => {
  //   const id = generateRandomId(10);
  //   const newSearchParams = new URLSearchParams();
  //   newSearchParams.set("id", id);
  //   const newUrl = `${window.location.pathname}?${newSearchParams.toString()}`;
  //   window.history.pushState({}, "", newUrl);

  //   setStoredData(id, { id, timestamp: Date.now() });

  //   editor.replaceBlocks(editor.document, [
  //     {
  //       type: "heading",
  //       content: "Welcome to the GFI Writing App!",
  //     },
  //     {
  //       type: "paragraph",
  //       content: "Press the '/' key to open the Slash Menu",
  //     },
  //     {
  //       type: "paragraph",
  //       content: "It's been replaced with a custom component",
  //     },
  //     {
  //       type: "paragraph",
  //     },
  //   ]);
  //   // saveContent(id, Date.now());
  //   await initializeEditor();
  //   loadHistory();
  // };

  // const saveContent = async (parseId?: string, timestamp?: number) => {
  //   if (editor) {
  //     try {
  //       const content = JSON.stringify(editor.document);

  //       const blocks = editor.document;
  //       let title;

  //       if (
  //         blocks.length > 0 &&
  //         blocks[0].type === "heading" &&
  //         blocks[0].props.level === 1
  //       ) {
  //         title = blocks[0].content.map((item: any) => item.text).join("");
  //       }

  //       let chooseId: string;

  //       const searchParams = new URLSearchParams(window.location.search);
  //       const paramId = searchParams.get("id");

  //       if (parseId) {
  //         chooseId = parseId;
  //       } else if (paramId) {
  //         chooseId = paramId;
  //       } else {
  //         const id = generateRandomId(10);

  //         const newSearchParams = new URLSearchParams();
  //         newSearchParams.set("id", id);
  //         const newUrl = `${
  //           window.location.pathname
  //         }?${newSearchParams.toString()}`;
  //         window.history.pushState({}, "", newUrl);

  //         chooseId = id;
  //       }

  //       if (timestamp) {
  //         setStoredData(chooseId, {
  //           id: chooseId,
  //           content,
  //           title: title,
  //           timestamp,
  //         });
  //       } else {
  //         setStoredData(chooseId, { id: chooseId, content, title: title });
  //       }

  //       const history = await getAllStoredData();
  //       if (history) setHistoryContent(history);
  //     } catch (error) {
  //       console.error("Error saving content:", error);
  //     }
  //   }
  // };

  const initializeEditor = async () => {
    const searchParams = new URLSearchParams(window.location.search);
    const type = searchParams.get("type");
    // const id = searchParams.get("id");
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

          // const id = generateRandomId(10);

          // const newSearchParams = new URLSearchParams();
          // newSearchParams.set("id", id);
          // const newUrl = `${
          //   window.location.pathname
          // }?${newSearchParams.toString()}`;
          // window.history.pushState({}, "", newUrl);

          // await saveContent(id, Date.now());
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
    // else if (id) {
    //   const storagedContent = await getStoredData(id);
    //   if (storagedContent && storagedContent.content) {
    //     editor.replaceBlocks(
    //       editor.document,
    //       JSON.parse(storagedContent.content) as PartialBlock[]
    //     );
    //   }
    //   setSelectedId(id);
    // }

    // loadHistory();
  };

  // const openStorageContent = async (id: string) => {
  //   try {
  //     const newSearchParams = new URLSearchParams();
  //     newSearchParams.set("id", id);
  //     const newUrl = `${
  //       window.location.pathname
  //     }?${newSearchParams.toString()}`;
  //     window.history.pushState({}, "", newUrl);

  //     setSelectedId(id);
  //     await initializeEditor();
  //   } catch (error) {
  //     console.error("Error opening storage content:", error);
  //   }
  // };

  // const handleDeleteStoragedContent = async (
  //   event: React.MouseEvent,
  //   id: string
  // ) => {
  //   event.stopPropagation(); // Prevent the click event from bubbling up
  //   try {
  //     const success = await deleteStoredData(id);
  //     if (success) {
  //       if (selectedId === id) {
  //         const newUrl = window.location.pathname;
  //         window.history.pushState({}, "", newUrl);
  //         setSelectedId(null);

  //         if (editor) {
  //           editor.replaceBlocks(editor.document, [{ type: "paragraph" }]);
  //         }
  //       }
  //       const history = await getAllStoredData();
  //       setHistoryContent(history);
  //     } else {
  //       throw new Error("Failed to delete content");
  //     }
  //   } catch (error) {
  //     console.error(error);
  //     toast({
  //       variant: "destructive",
  //       title: "Delete Failed",
  //       description: "Unable to delete the content. Please try again.",
  //     });
  //   }
  // };

  useEffect(() => {
    initializeEditor();
  }, []);

  // useEffect(() => {
  //   loadHistory();
  // }, []);

  // const toggleNavbar = () => {
  //   setIsCollapsed(!isCollapsed);
  // };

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
        {/* <div
          className={`border h-full w-72 fixed z-20 bg-white transition-transform duration-300 ${
            isCollapsed ? "-translate-x-full" : "translate-x-0"
          }`}
        >
          <div className="p-2 absolute h-full w-full overflow-y-auto whitespace-nowrap">
            <div className="pl-2 flex justify-between gap-2 mb-4">
              <span className=" py-2 block text-lg font-medium from-neutral-400"></span>
              <Button className="gap-2" onClick={newEditor}>
                <Icon name="FilePlus2" /> New Editor
              </Button>
            </div>

            {historyContent && (
              <div className="space-y-1">
                <span className="pl-2 text-slate-600 text-sm">History</span>
                {historyContent.map((item, index) => {
                  const isSelected = selectedId === item.id;
                  return (
                    <div
                      key={`${item.id}-${index}`}
                      className={`p-2 cursor-pointer hover:bg-gray-100 rounded overflow-hidden text-ellipsis relative group/item ${
                        isSelected && "bg-gray-200"
                      } `}
                    >
                      <div
                        onClick={() => {
                          if (!isSelected) openStorageContent(item.id);
                        }}
                      >
                        {item.title && item.title !== ""
                          ? item.title
                          : "New Editor"}
                      </div>
                      <Tooltip>
                        <TooltipTrigger
                          className="absolute right-0 top-0 h-full flex justify-center items-center invisible group-hover/item:visible p-3 bg-slate-300 bg-opacity-70 hover:bg-red-300 transition-all"
                          onClick={(e) =>
                            handleDeleteStoragedContent(e, item.id)
                          }
                        >
                          <Icon name="Trash" />
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Delete</p>
                        </TooltipContent>
                      </Tooltip>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div> */}
        <div className={`flex-grow transition-margin duration-300`}>
          <header className="sticky top-0 z-10 w-full border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
            <div className="flex py-2 px-4 items-center justify-between">
              <div className="flex items-center gap-4">
                {/* <Button
                  variant="outline"
                  onClick={toggleNavbar}
                  className="p-2"
                >
                  {isCollapsed ? (
                    <Icon name="IndentIncrease" className="w-6 h-6" />
                  ) : (
                    <Icon name="IndentDecrease" className="w-6 h-6" />
                  )}
                </Button> */}
                {/* <Button onClick={() => sendMessage()}>Send Message</Button> */}
              </div>

              <img src="/gfi-logo.png" className="h-10" />
              <div className="flex gap-3 items-center">
                {/* <div className="relative flex justify-center items-center">
                  <div className="bg-green-500 w-2 h-2 rounded-full" />
                  <div className="absolute bg-green-500 w-2 h-2 rounded-full animate-ping" />
                </div>
                <span className="text-sm">Connected</span> */}
              </div>
            </div>
          </header>
          <div className="h-full px-0 lg:px-40 pt-10">
            <BlockNoteView
              editor={editor}
              theme="light"
              // onChange={() => saveContent()}
            ></BlockNoteView>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
