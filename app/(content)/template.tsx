export default function Template({ children }: Readonly<{ children: React.ReactNode }>) {
  return <div className="animate-[fade-in_700ms_ease-out_50ms_both]">{children}</div>;
}
