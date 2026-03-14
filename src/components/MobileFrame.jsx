export default function MobileFrame({ children }) {
  return (
    <div className="h-screen w-screen flex items-center justify-center bg-gray-50 overflow-hidden">
      {/* 
        This is a clean, responsive container. 
        - Fits 'any screen of mobiles' by using w-full.
        - On desktop, it centers with 'max-w-md' to maintain the app look without artificial bezels.
      */}
      <div className="w-full h-full sm:max-w-[450px] bg-white shadow-none sm:shadow-2xl flex flex-col relative overflow-hidden">
        <div className="flex-1 overflow-y-auto no-scrollbar bg-white relative">
          {children}
        </div>
      </div>
    </div>
  );
}
