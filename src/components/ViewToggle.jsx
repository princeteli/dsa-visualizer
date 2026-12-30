import React from 'react'

const ViewToggle = ({ viewMode, onChange }) => {
  return (
    <div className="inline-flex p-0.5 bg-slate-950/80 rounded-[6px] border border-blue-500/35">
      <button
        type="button"
        onClick={() => onChange("2D")}
        className={`px-3 py-1 text-xs font-medium rounded-[4px] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 ${
          viewMode === "2D"
            ? "bg-blue-600 text-white shadow-[0_0_12px_rgba(37,99,235,0.6)]"
            : "text-slate-300 hover:text-white"
        }`}
      >
        2D Canvas
      </button>

      <button
        type="button"
        onClick={() => onChange("3D")}
        className={`px-3 py-1 text-xs font-medium rounded-[4px] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 ${
          viewMode === "3D"
            ? "bg-blue-600 text-white shadow-[0_0_12px_rgba(37,99,235,0.6)]"
            : "text-slate-300 hover:text-white"
        }`}
      >
        3D Space
      </button>
    </div>
  )
}

export default ViewToggle