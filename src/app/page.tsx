export default function Home() {
  return (
    <main className="site-grid flex-1 content-start">
      <header className="col-span-12 sm:col-span-6 lg:col-span-4 flex flex-col items-start text-[1.5rem] font-bold leading-[1.15] tracking-[-0.03em]">
        <h1 className="font-bold">Daniel Biacan III</h1>
        <address className="not-italic flex flex-col items-start">
          <a
            href="tel:+639293877751"
            className="transition-opacity hover:opacity-60 focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-foreground"
          >
            +63 929 387 7751
          </a>
          <a
            href="mailto:danielbiacaniii@gmail.com"
            className="transition-opacity hover:opacity-60 focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-foreground"
          >
            danielbiacaniii@gmail.com
          </a>
        </address>
      </header>
    </main>
  );
}
