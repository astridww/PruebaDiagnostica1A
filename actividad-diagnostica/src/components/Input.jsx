import { forwardRef } from 'react';

export const Input = forwardRef(({ label, error, ...props }, ref) => {
  return (
    <div className="flex flex-col mb-4 w-full">
      <label className="mb-1.5 text-sm font-semibold text-gray-300">{label}</label>
      <input 
        ref={ref} 
        {...props} 
        className="w-full bg-zinc-900 border border-zinc-700 text-white p-2.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all placeholder-gray-500" 
      />
      {error && <span className="text-red-400 text-xs mt-1 font-medium">⚠️ {error}</span>}
    </div>
  );
});

Input.displayName = 'Input';