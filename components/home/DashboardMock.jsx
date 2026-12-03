// Decorative, code-drawn product UI used in the hero and product cards.
// Pure markup — no images — so it costs no network requests and stays crisp at any size.

const bars = [38, 52, 44, 66, 58, 78, 70, 92];

export default function DashboardMock({ variant = 'full', accent = 'primary', className = '' }) {
  const tone = {
    primary: 'bg-primary',
    violet: 'bg-violet-500',
    emerald: 'bg-emerald-500',
  }[accent];
  const soft = {
    primary: 'bg-primary/15',
    violet: 'bg-violet-500/15',
    emerald: 'bg-emerald-500/15',
  }[accent];

  if (variant === 'compact') {
    return (
      <div aria-hidden="true" className={`flex h-full w-full flex-col gap-1.5 rounded-lg border bg-white p-2 shadow-sm ${className}`}>
        <div className="flex items-center gap-1">
          <span className={`h-1.5 w-1.5 rounded-full ${tone}`} />
          <span className="h-1 w-10 rounded bg-slate-200" />
        </div>
        <div className="grid grid-cols-3 gap-1">
          {[0, 1, 2].map((i) => (
            <div key={i} className={`h-4 rounded ${soft}`} />
          ))}
        </div>
        <div className="flex flex-1 items-end gap-1">
          {bars.map((h, i) => (
            <span key={i} className={`flex-1 rounded-sm ${i > 4 ? tone : soft}`} style={{ height: `${h}%` }} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div aria-hidden="true" className={`flex h-full w-full bg-white text-[0.375rem] ${className}`}>
      <div className="flex w-[13%] flex-col gap-2 border-r bg-slate-50 p-2">
        <span className={`h-3 w-3 rounded ${tone}`} />
        {[0, 1, 2, 3, 4].map((i) => (
          <span key={i} className={`h-1.5 rounded ${i === 0 ? soft : 'bg-slate-200'}`} />
        ))}
      </div>
      <div className="flex-1 p-3">
        <p className="mb-0.5 text-[0.4375rem] font-semibold text-slate-800">Good Morning</p>
        <p className="mb-2 text-[0.3125rem] text-slate-400">Here&apos;s what&apos;s happening today</p>
        <div className="mb-2 grid grid-cols-4 gap-1.5">
          {['12.5K', '0.4K', '1.2K', '87%'].map((v) => (
            <div key={v} className="rounded border bg-white p-1.5">
              <p className="text-[0.5rem] font-bold text-slate-800">{v}</p>
              <span className={`mt-1 block h-0.5 w-6 rounded ${soft}`} />
            </div>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          <div className="col-span-2 rounded border p-2">
            <div className="flex h-14 items-end gap-1">
              {bars.map((h, i) => (
                <span key={i} className={`flex-1 rounded-sm ${i > 4 ? tone : soft}`} style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>
          <div className="flex items-center justify-center rounded border">
            <span className={`h-9 w-9 rounded-full border-[0.3125rem] border-slate-100 ${accent === 'primary' ? 'border-t-primary border-r-primary' : 'border-t-violet-500'}`} />
          </div>
        </div>
      </div>
    </div>
  );
}
