export default function Loading() {
  const SkeletonCard = () => (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="h-56 w-full rounded-md bg-gray-200 animate-pulse"></div>
      <div className="mt-5">
        <div className="h-6 w-3/4 rounded-md bg-gray-200 animate-pulse"></div>
        <div className="mt-3 h-8 w-1/2 rounded-md bg-gray-200 animate-pulse"></div>
      </div>
    </div>
  );

  return (
    <main className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
      <div className="h-10 w-1/2 mx-auto rounded-md bg-gray-200 animate-pulse mb-10"></div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
      </div>
    </main>
  );
}
