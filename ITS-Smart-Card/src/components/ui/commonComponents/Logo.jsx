export default function Logo({isSidebarOpen}) {
   
   
   return (
     <div className="flex items-center space-x-2">
       
       {
         isSidebarOpen ?
         <div className="w-8 h-8 bg-white/10 rounded flex items-center justify-center text-white">
         ITS
       </div>:""
       }
       <span className="w-8 h-8 text-black text-xl font-semibold">SC</span>
     </div>
   )
 }
 
 