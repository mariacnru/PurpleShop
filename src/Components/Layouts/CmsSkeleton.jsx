import React from 'react';

const Skeleton = ({ className = '' }) => (
  <div className={`animate-pulse rounded-lg bg-zinc-950 ${className}`} />
);

const CmsSkeleton = () => {
  return (
    <div className="min-h-screen bg-zinc-50 p-4 md:p-6">
      <div className="mx-auto flex max-w-[1600px] gap-6">
        {/* Sidebar */}
        <aside className="hidden w-64 shrink-0 rounded-2xl bg-zinc-800 p-5 shadow-sm lg:block">
          <Skeleton className="mb-10 h-10 w-36" />

          <div className="space-y-5">
            {Array.from({ length: 7 }).map((_, index) => (
              <div key={index} className="flex items-center gap-3">
                <Skeleton className="size-9 rounded-lg" />
                <Skeleton className="h-4 w-28" />
              </div>
            ))}
          </div>

          <div className="mt-16 rounded-xl bg-zinc-50 p-4">
            <Skeleton className="mb-3 h-4 w-24" />
            <Skeleton className="mb-2 h-3 w-full" />
            <Skeleton className="h-3 w-2/3" />
          </div>
        </aside>

        {/* Main Content */}
        <main className="min-w-0 flex-1 space-y-6">
          {/* Page Title */}
          <div className="space-y-2">
            <Skeleton className="h-7 w-48" />
            <Skeleton className="h-4 w-64" />
          </div>

          {/* Table */}
          <section className="overflow-hidden rounded-2xl bg-zinc-800 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-4 p-5">
              <Skeleton className="h-5 w-36" />
              <Skeleton className="h-10 w-40 rounded-xl" />
            </div>

            <div className="overflow-x-auto">
              <div className="min-w-[600px]">
                {/* Table Header */}
                <div className="flex gap-4 border-y border-zinc-700 bg-zinc-50 p-4">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Skeleton key={index} className="h-4 flex-1" />
                  ))}
                </div>

                {/* Table Rows */}
                {Array.from({ length: 6 }).map((_, index) => (
                  <div key={index} className="flex items-center gap-4 border-b border-zinc-700 p-4">
                    <Skeleton className="h-4 flex-1" />
                    <Skeleton className="h-4 flex-1" />
                    <Skeleton className="h-4 flex-1" />
                    <Skeleton className="h-4 flex-1" />
                    <Skeleton className="h-8 flex-1 rounded-lg" />
                  </div>
                ))}
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default CmsSkeleton;
