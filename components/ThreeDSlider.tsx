import React, { useState, useEffect, useRef } from 'react';

interface ThreeDSliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit: string;
  onChange: (val: number) => void;
  onUnitClick?: () => void;
  colorTheme: 'indigo' | 'emerald' | 'amber';
}

const colorMap = {
  indigo: {
    bg: 'bg-indigo-600',
    text: 'text-indigo-600',
    track: 'bg-indigo-600',
    ring: 'focus-within:ring-indigo-200',
    border: 'focus-within:border-indigo-300'
  },
  emerald: {
    bg: 'bg-emerald-500',
    text: 'text-emerald-600',
    track: 'bg-emerald-500',
    ring: 'focus-within:ring-emerald-200',
    border: 'focus-within:border-emerald-300'
  },
  amber: {
    bg: 'bg-amber-500',
    text: 'text-amber-600',
    track: 'bg-amber-500',
    ring: 'focus-within:ring-amber-200',
    border: 'focus-within:border-amber-300'
  }
};

const ThreeDSlider: React.FC<ThreeDSliderProps> = ({ 
  label, 
  value, 
  min, 
  max, 
  step = 1, 
  unit, 
  onChange,
  onUnitClick,
  colorTheme
}) => {
  
  const theme = colorMap[colorTheme];
  const [localValue, setLocalValue] = useState<string>(value.toString());
  const [isEditing, setIsEditing] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Sync state with props when not editing
  useEffect(() => {
    if (!isEditing) {
      setLocalValue(value.toLocaleString('en-IN'));
    }
  }, [value, isEditing]);

  const percentage = Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100));

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Allow digits and one decimal point
    const rawVal = e.target.value.replace(/[^0-9.]/g, '');
    setLocalValue(rawVal);
  };

  const commitValue = () => {
    setIsEditing(false);
    let numVal = parseFloat(localValue);
    
    if (isNaN(numVal)) {
      setLocalValue(value.toLocaleString('en-IN'));
      return;
    }

    // Clamp value
    if (numVal < min) numVal = min;
    if (numVal > max) numVal = max;

    // Round to step precision if needed (optional, depends on UX preference)
    // numVal = Math.round(numVal / step) * step;

    onChange(numVal);
    setLocalValue(numVal.toLocaleString('en-IN'));
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      inputRef.current?.blur();
    }
  };

  const handleFocus = () => {
    setIsEditing(true);
    // Show raw number for editing
    setLocalValue(value.toString());
    setTimeout(() => inputRef.current?.select(), 0);
  };

  return (
    <div className="mb-8 md:mb-10 group">
      {/* Header: Label and Input Box */}
      <div className="flex justify-between items-end mb-5">
        <label className="text-gray-600 font-bold text-lg">{label}</label>
        
        {/* Value Display Box */}
        <div className={`flex items-center bg-white border border-gray-200 rounded-xl px-2 py-1.5 shadow-sm transition-all duration-200 ${theme.ring} ${theme.border} min-w-[140px] max-w-[200px]`}>
          <input
             ref={inputRef}
             type="text"
             value={localValue}
             onChange={handleInputChange}
             onBlur={commitValue}
             onFocus={handleFocus}
             onKeyDown={handleKeyDown}
             className="w-full bg-transparent font-bold text-slate-800 text-xl text-right focus:outline-none"
          />
          <button 
            onClick={onUnitClick}
            disabled={!onUnitClick}
            className={`text-gray-400 font-bold text-sm pt-1 ml-2 pl-2 border-l border-gray-100 min-w-[30px] text-left hover:text-indigo-600 transition-colors ${onUnitClick ? 'cursor-pointer' : 'cursor-default'}`}
            title={onUnitClick ? "Click to toggle unit" : ""}
          >
            {unit}
          </button>
        </div>
      </div>
      
      {/* Slider Track Container */}
      <div className="relative w-full h-8 flex items-center select-none">
        {/* Background Track */}
        <div className="absolute w-full h-3 bg-gray-100 rounded-full overflow-hidden shadow-inner">
          {/* Active Fill */}
          <div 
            className={`h-full ${theme.track} transition-all duration-75 ease-out rounded-r-full opacity-90`}
            style={{ width: `${percentage}%` }}
          />
        </div>
        
        {/* Invisible Range Input for Interaction */}
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="absolute w-full h-full opacity-0 cursor-pointer z-20"
        />

        {/* Custom Visual Thumb */}
        <div 
            className="absolute h-7 w-7 bg-white rounded-full shadow-[0_4px_8px_rgba(0,0,0,0.15)] border-[3px] border-white flex items-center justify-center pointer-events-none z-10 transition-all duration-75 ease-out transform group-hover:scale-110"
            style={{ left: `calc(${percentage}% - 14px)` }}
        >
            <div className={`w-3 h-3 rounded-full ${theme.bg}`}></div>
        </div>
      </div>
      
      {/* Min/Max Labels */}
      <div className="flex justify-between mt-1 text-xs text-gray-400 font-medium px-1">
        <span>{min.toLocaleString('en-IN')} {unit}</span>
        <span>{max.toLocaleString('en-IN')} {unit}</span>
      </div>
    </div>
  );
};

export default ThreeDSlider;