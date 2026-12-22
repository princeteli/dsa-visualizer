import React from 'react'

const ViewToggle = ({ viewMode, onChange }) => {
  return (
    <div className="inline-flex p-0.5 bg-[#F7F7F5] rounded-[5px] border border-[#DDDDD8]">
      <button
        type="button"
        onClick={() => onChange("2D")}
        className={`px-3 py-1 text-xs font-medium rounded-[4px] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2457D6] ${
          viewMode === "2D"
            ? "bg-[#2457D6] text-white"
            : "text-[#575752] hover:text-[#1C1C1A]"
        }`}
      >
        2D Canvas
      </button>

      <button
        type="button"
        onClick={() => onChange("3D")}
        className={`px-3 py-1 text-xs font-medium rounded-[4px] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2457D6] ${
          viewMode === "3D"
            ? "bg-[#2457D6] text-white"
            : "text-[#575752] hover:text-[#1C1C1A]"
        }`}
      >
        3D Space
      </button>
    </div>
  )
}

export default ViewToggle