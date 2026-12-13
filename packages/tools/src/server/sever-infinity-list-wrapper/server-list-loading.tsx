interface ServerListLoadingProps {
  label?: string;
}

export function ServerListLoading({
  label = "Loading...",
}: ServerListLoadingProps) {
  return (
    <div
      role="status"
      className="syrax-tools-loading"
    >
      <span
        aria-hidden="true"
        className="syrax-tools-spinner"
      />

      <span>{label}</span>
    </div>
  );
}