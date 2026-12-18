export function Screen({ children, className = "" }) {
  return (
    <div
      className={`flex flex-col flex-1 w-full min-h-dvh ${className}`}
    >
      {children}
    </div>
  );
}
