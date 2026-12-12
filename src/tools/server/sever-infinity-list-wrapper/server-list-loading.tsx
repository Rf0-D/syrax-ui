interface ServerListLoadingProps {
  label?: string;
}

export function ServerListLoading({
  label = "Loading...",
}: ServerListLoadingProps) {
  return (
    <div
      role="status"
      className={[
        "syrax:flex",
        "syrax:w-full",
        "syrax:items-center",
        "syrax:justify-center",
        "syrax:gap-3",
        "syrax:py-6",
        "syrax:text-sm",
        "syrax:text-(color:--syrax-muted-foreground)",
      ].join(" ")}
    >
      <span
        aria-hidden="true"
        className={[
          "syrax:size-5",
          "syrax:shrink-0",
          "syrax:rounded-full",
          "syrax:border-2",
          "syrax:border-solid",
          "syrax:border-current",
          "syrax:border-t-transparent",
          "syrax:animate-spin",
          "syrax:motion-reduce:animate-none",
        ].join(" ")}
      />

      <span>{label}</span>
    </div>
  );
}