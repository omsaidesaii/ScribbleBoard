import React, { useEffect, useState } from 'react';
import {ZegoSuperBoardManager} from 'zego-superboard-web';
import {ZegoExpressEngine} from 'zego-express-engine-webrtc';
import ToolBox from './components/ToolBox';
import ColorPalette from './components/ColorPalette';

const App = () => {
  // Initialize the ZegoExpressEngine instance
  const appID = Number(import.meta.env.VITE_ZEGO_APP_ID)

  const serverUrl = import.meta.env.VITE_ZEGO_SERVER_URL

  const userId=import.meta.env.VITE_ZEGO_USER_ID


  const roomId=import.meta.env.VITE_ZEGO_ROOM_ID

  const username=import.meta.env.VITE_ZEGO_USERNAME

  const token=import.meta.env.VITE_ZEGO_TOKEN

  const [currentTool,setCurrentTool]=useState(null)


  const zg = new ZegoExpressEngine (appID, serverUrl);

  const zegoSuperBoard = ZegoSuperBoardManager.getInstance();

  const initializeBoard=async()=>{
     await zegoSuperBoard.init(zg, {
    parentDomID: 'scribbleboard', // D of the parent container to be mounted to.
    appID: appID, // The AppID you get.
    userID: userId, // User-defined ID
    token: token // The Token you get that used for validating the user identity.
});


  setCurrentTool(zegoSuperBoard.getToolType())

await zg.loginRoom(roomId, token, {userID:userId, userName:username}, {userUpdate: true});

await zegoSuperBoard.createWhiteboardView({
    name: 'scribbleboard', // Whiteboard name
    perPageWidth: window.innerWidth, // Width of each whiteboard page
    perPageHeight: window.innerHeight, // Height of each whiteboard page
    pageCount:1 // Page count of a whiteboard
});


  }

  useEffect(() => {
  if (zegoSuperBoard) {
    initializeBoard();
  }
  return () => {
    // Use an async IIFE for cleanup
    (async () => {
      try {
        await zegoSuperBoard.destroySuperBoardSubView(/* subViewID, not roomId */);
        await zg.logoutRoom(roomId);
        await zegoSuperBoard.unInit();
        zg.destroyEngine();
      } catch (err) {
        console.error('Cleanup error:', err);
      }
    })();
  };
}, [zegoSuperBoard]);


  return (
    <div className='relative h-[100vh]'>
      <div className='absolute h-screen w-screen' id="scribbleboard"></div>

  <ToolBox currentTool={currentTool} setTool={(tool)=>{
    zegoSuperBoard.setToolType(tool.type);
    setCurrentTool(tool.type)
  }} />

  <ColorPalette 
  setBrushColor={(color)=>ZegoSuperBoardManager.getInstance().setBrushColor(color)}
  setBackgroundColor={(color)=>ZegoSuperBoardManager.getInstance().setWhiteboardBackgroundColor(color)}
  setBrushSize={(size)=>ZegoSuperBoardManager.getInstance().setBrushSize(size)}
  setFontSize={(size)=>ZegoSuperBoardManager.getInstance().setFontSize(Number(size))}
  />

    </div>
  );
};

export default App;
