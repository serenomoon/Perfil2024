const SIZE_CLASSES = {
  sm: "h-6 w-6 border-2",
  md: "h-10 w-10 border-4",
  lg: "h-12 w-12 border-4",
};

export function LoadingSpinner({
  size = "md",
  label = "Cargando",
  colorClassName = "border-white",
}) {
  const sizeClass = SIZE_CLASSES[size] ?? SIZE_CLASSES.md;

  return (
    <div
      className={`${sizeClass} animate-spin rounded-full ${colorClassName} border-t-transparent`}
      role="status"
      aria-label={label}
    />
  );
}
