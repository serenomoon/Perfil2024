export const Logo = ({
  className = "",
  textClassName = "text-forest group-hover:text-salmon",
  ...props
}) => (
  <div className={`flex flex-row items-center gap-2.5 ${className}`}>
    <img
      src="/img/favicon.png"
      alt="Saulo Fernández"
      width={36}
      height={36}
      className="w-9 h-9 object-contain png-outline-mostaza-sm"
      {...props}
    />
    <span
      className={`font-semibold tracking-tight text-lg transition-colors ${textClassName}`}
    >
      Saulo Fernández
    </span>
  </div>
);
