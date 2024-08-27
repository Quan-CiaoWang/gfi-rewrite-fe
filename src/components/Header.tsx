import URLParsingDialog from "./URLParsingDialog";

const Header = () => (
  <header className="sticky top-0 z-10 w-full border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
    <div className="flex py-2 px-4 items-center justify-between">
      <div className="flex items-center gap-4">
        <URLParsingDialog />
      </div>
      <img src="/gfi-logo.png" className="h-10" alt="GFI Logo" />
      <div />
    </div>
  </header>
);

export default Header;
