export default function PageSkeleton() {
  return (
    <div className="min-h-screen bg-dark flex flex-col">
      {/* Navbar skeleton */}
      <div className="fixed top-0 left-0 right-0 h-[76px] bg-dark/95 flex items-center px-10 gap-6 z-50">
        <div className="skeleton w-11 h-11 rounded-full" />
        <div className="flex flex-col gap-1.5">
          <div className="skeleton w-36 h-4 rounded" />
          <div className="skeleton w-20 h-2.5 rounded" />
        </div>
        <div className="ml-auto flex gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="skeleton w-16 h-3 rounded" />
          ))}
          <div className="skeleton w-28 h-9 rounded-full" />
        </div>
      </div>
      {/* Hero skeleton */}
      <div className="h-screen skeleton mt-0" style={{ background: 'linear-gradient(180deg,#0a1a0e 0%,#152b1a 100%)' }}>
        <div className="flex flex-col items-center justify-center h-full gap-5 px-6">
          <div className="skeleton w-48 h-4 rounded-full" style={{ background: 'rgba(255,255,255,0.07)' }} />
          <div className="skeleton w-80 h-16 rounded-lg" style={{ background: 'rgba(255,255,255,0.07)' }} />
          <div className="skeleton w-56 h-8 rounded-lg" style={{ background: 'rgba(255,255,255,0.06)' }} />
          <div className="skeleton w-96 h-4 rounded" style={{ background: 'rgba(255,255,255,0.05)' }} />
          <div className="flex gap-4 mt-2">
            <div className="skeleton w-44 h-12 rounded-full" style={{ background: 'rgba(12,157,78,0.3)' }} />
            <div className="skeleton w-36 h-12 rounded-full" style={{ background: 'rgba(255,255,255,0.07)' }} />
          </div>
        </div>
      </div>
    </div>
  )
}
