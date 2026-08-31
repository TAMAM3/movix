function LoadingSkeleton({
  count = 12,
}) {
  return (
    <div className="movie-grid skeleton-grid">

      {Array.from({
        length: count,
      }).map((_, index) => (
        <div
          className="skeleton-card"
          key={index}
        >

          <div className="skeleton-poster" />

          <div className="skeleton-line skeleton-title-line" />

          <div className="skeleton-line skeleton-small-line" />

        </div>
      ))}

    </div>
  );
}

export default LoadingSkeleton;