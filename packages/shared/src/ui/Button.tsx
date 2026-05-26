'use client'; // Essential for Next.js app router to process internal events safely

export function Button({
  onClick,
  children,
}: {
  onClick?: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-700 transition-all active:scale-98 shadow-sm"
    >
      {children}
    </button>
  );
}
