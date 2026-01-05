import React from 'react'
import logo from '../assets/SNAXA.png'

const Room = ({username, room, setUsername, setRoom,setChatScreen, socket}) => {


      const sendRoom = () => {
  socket.emit("room", room)
  setChatScreen(true)
}

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="w-1/3 h-[500px] bg-indigo-600 flex flex-col space-y-4 p-4 rounded-2xl">
         {/* LOGO */}
        <div className='flex justify-center py-4 border-b'>
          <img 
            src={logo} 
            alt="SNAXA Logo"
            className='h-12 rounded-2xl rounded-tr[15px] shadow-md object-contain'
          />
        </div>
        <h1 className="font-bold text-2xl text-white text-center">
          WELCOME TO CHAT
        </h1>

        <input value={username} onChange={e => setUsername(e.target.value)}
          className="w-full h-12 rounded-xl px-4 bg-white shadow-md outline-none focus:ring-2 focus:ring-indigo-400"
          type="text"
          placeholder="Username"
        />

        <input value={room} onChange={e => setRoom(e.target.value)}
          className="w-full h-12 rounded-xl px-4 bg-white shadow-md outline-none focus:ring-2 focus:ring-indigo-400"
          type="text"
          placeholder="Room"
        />

        <div onClick={sendRoom}
         className=" flex items-center justify-center tracking-wider mt-auto h-12 rounded-xl bg-white text-indigo-600 font-bold shadow-md hover:bg-gray-100 transition">CHAT !!!
        </div>
      </div>
    </div>
  )
}
export default Room;
