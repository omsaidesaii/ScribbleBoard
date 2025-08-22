import { Minus } from 'lucide-react';
import React, { useState } from 'react';

const colors = [
  '#EF4444',
  '#3B82F6',
  '#020202',
  '#F59E0B',
  '#8B5CF6',
  '#EC4899',
];

const strokes=[
    {
        id:1,
        stroke:5,
        iconColor:"text-gray-300",
        icon:Minus,
        type:"small"
    },
    {
        id:2,
        stroke:10,
        iconColor:"text-gray-400",
        icon:Minus,
        type:"medium"

    },
    {
        id:3,
        stroke:15,
        iconColor:"text-gray-700",
        icon:Minus,
        type:"large"
    }
]

const ColorPalette = ({setBrushColor,setBackgroundColor,setBrushSize,setFontSize}) => {


    const [currentStroke,setCurrentStroke]=useState(5)

  return (
    <div className="absolute top-[30%] p-4 left-4 bg-white rounded-lg shadow-lg">
      <h3 className="text-xs  font-semibold text-gray-800 mb-2">Stroke</h3>
      <div className="flex gap-2 mb-2">
        {colors.map ((color, index) => (
          <button
            className="w-6 h-6 cursor-pointer rounded-md hover:scale-105 transition-transform focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-600"
            key={index}
            style={{backgroundColor: color}}
            onClick={() => setBrushColor (color)}
            title={color}
          />
        ))}
      </div>
      <h3 className="text-xs  font-semibold text-gray-800 mt-4 mb-2">Background</h3>
      <div className="flex gap-2 mb-2">
        {colors.map ((color, index) => (
          <button
            className="w-6 h-6 cursor-pointer rounded-md hover:scale-105 transition-transform focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-600"
            key={index}
            style={{backgroundColor: color}}
            onClick={() => setBackgroundColor (color)}
            title={color}
          />
        ))}
      </div>
      <h3 className="text-xs  font-semibold text-gray-800 mt-4 mb-2">
        Stroke Width
      </h3>
      <div className='flex gap-2 mb-2'>
        {strokes.map((stroke)=> (
        <div key={stroke.id} onClick={()=>{
            setBrushSize(stroke.stroke);
            setCurrentStroke(stroke.stroke)
        }} className={`bg-gray-200 cursor-pointer rounded-md w-8 h-8 flex justify-center items-center ${stroke.iconColor} ${stroke.stroke === currentStroke && "bg-purple-300"}`}>
             <stroke.icon/> 
             </div> ))}
      </div>

      <h3 className="text-xs  font-semibold text-gray-800 mt-4 mb-2">
        Font Size (px)
      </h3>
        
        <input type="tel" name='font-size' className='text-center outline-none bg-gray-200 rounded-md py-2 font-semibold text-gray-600' onChange={(e)=>{
            setFontSize(e.target.value)
        }} />

    </div>
  );
};

export default ColorPalette;
