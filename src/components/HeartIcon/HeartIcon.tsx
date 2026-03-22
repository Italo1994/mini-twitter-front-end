export function HeartIcon({ liked }: { liked: boolean }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill={liked ? "red" : "none"}
      viewBox="0 0 24 24"
      stroke="red"
      className="w-6 h-6 cursor-pointer"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M4.318 6.318C5.77 4.866 8.086 4.866 9.536 6.318L12 8.782l2.464-2.464c1.45-1.452 3.766-1.452 5.218 0 1.452 1.452 1.452 3.768 0 5.22L12 21.35l-7.682-9.812c-1.452-1.452-1.452-3.768 0-5.22z"
      />
    </svg>
  );
}