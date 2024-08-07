import { useState } from "react";

import { Icon } from "./components/Icon";
import { Button } from "./components/ui/button";

function App() {
  const [isCollapsed, setIsCollapsed] = useState(true);

  const toggleNavbar = () => {
    setIsCollapsed(!isCollapsed);
  };

  return (
    <div className="relative h-screen">
      <div className="flex w-full h-full">
        <div
          className={`border h-full w-72 fixed z-20 bg-white transition-transform duration-300 ${
            isCollapsed ? "-translate-x-full" : "translate-x-0"
          }`}
        >
          <div className="p-2 absolute h-full w-full overflow-y-auto whitespace-nowrap">
            <div className="pl-2">
              <span className=" py-2 block text-lg font-medium from-neutral-400">
                History
              </span>
            </div>

            <div>
              {new Array(100)
                .fill({
                  title: "lorem ipsum dolor sit amet consectetur",
                })
                .map((item, index) => (
                  <div
                    key={index}
                    className="p-2 cursor-pointer hover:bg-gray-100 rounded overflow-hidden text-ellipsis"
                  >
                    {item.title}
                  </div>
                ))}
            </div>
          </div>
        </div>
        <div
          className={`flex-grow transition-margin duration-300 space-y-4 ${
            isCollapsed ? "ml-0" : "ml-72"
          }`}
        >
          <header className="sticky top-0 z-10 w-full border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
            <div className="flex py-2 px-4 items-center justify-between">
              <div className="flex gap-2">
                <Button variant="outline" onClick={toggleNavbar}>
                  {isCollapsed ? (
                    <Icon name="IndentIncrease" className="w-6 h-6" />
                  ) : (
                    <Icon name="IndentDecrease" className="w-6 h-6" />
                  )}
                </Button>
                <Button className="gap-2">
                  <Icon name="FilePlus2" /> Add new article
                </Button>
              </div>

              <img src="/gfi-logo.png" className="h-10" />
              <div></div>
            </div>
          </header>
        </div>
      </div>
    </div>
  );
}

export default App;
