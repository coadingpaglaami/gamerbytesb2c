'use client'

import { useState, useEffect } from "react";
import { Check } from "lucide-react";

const CustomCheckbox = ({ 
  defaultChecked = false, 
  onChange, 
  color = '#7C13B8',
  className = '' 
}) => {
  const [isChecked, setIsChecked] = useState(defaultChecked);

  useEffect(() => {
    setIsChecked(defaultChecked);
  }, [defaultChecked]);

  const handleChange = (e) => {
    const newChecked = e.target.checked;
    setIsChecked(newChecked);
    
    if (onChange) {
      onChange(newChecked);
    }
  };

  return (
    <label className={`relative cursor-pointer ${className}`}>
      <input 
        type="checkbox"
        className="sr-only peer" 
        checked={isChecked}
        onChange={handleChange}
      />
      <div 
        className={`w-5 h-5 border border-gray-300 rounded flex items-center justify-center transition-colors duration-150 ${
          isChecked ? `bg-[#7C13B8] border-transparent` : `bg-trasparent`
        }`}
      >
        {isChecked && (
          <Check size={14} className="text-white" />
        )}
      </div>
    </label>
  );
};

export default CustomCheckbox;