const Footer = () => {
  return (
    <footer className="border-t border-white/5 px-6 py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="flex items-center gap-2 text-sm text-muted">
          <div className="flex h-6 w-6 items-center justify-center rounded-md bg-accent/10 border border-accent/20">
            <svg
              width="12"
              height="12"
              viewBox="0 0 16 16"
              fill="none"
              className="text-accent"
            >
              <rect
                x="1"
                y="1"
                width="14"
                height="14"
                rx="3"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <rect x="6" y="6" width="4" height="4" rx="1" fill="currentColor" />
            </svg>
          </div>
          <span className="font-medium text-foreground">Sandbex</span>
        </div>

        <p className="text-xs text-muted">
          &copy; {new Date().getFullYear()} Sandbex. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
