import {Ban, BoxSelect, Circle, Eraser, Pen, RectangleHorizontal, Slash, TextCursorIcon} from 'lucide-react';
import React from 'react';

const toolArray = [
  {
    name: 'No',
    icon: Ban,
    type: 0,
  },
  {
    name: 'Pen',
    icon: Pen,
    type: 1,
  },
  {
    name: 'Text',
    icon: TextCursorIcon,
    type: 2,
  },
  {
    name: 'Line',
    icon: Slash,
    type: 4,
  },
  {
    name: 'Rectangle',
    icon: RectangleHorizontal,
    type: 8,
  },
  {
    name: 'Ellipse',
    icon: Circle,
    type: 16,
  },
  {
    name: 'Selector',
    icon: BoxSelect,
    type: 32,
  },
  {
    name: 'Eraser',
    icon: Eraser,
    type: 64,
  },
];

const ToolBox = ({currentTool,setTool}) => {
  return <div className='absolute top-6 left-0 right-0 '>
    <div className='flex gap-2 p-1 bg-white rounded-lg w-fit shadow-lg mx-auto'>
    {toolArray.map((tool)=>(
        <li className={`list-none p-3 rounded-lg cursor-pointer ${currentTool === tool.type?"bg-purple-300":"hover:bg-gray-200"}`} onClick={()=>setTool(tool)} key={tool.type} title='tool.name'>{""} <tool.icon width={16} height={14} /> {""}</li>
    ))}
    </div>
  </div>;
};

export default ToolBox;
