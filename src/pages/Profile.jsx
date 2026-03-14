export default function Profile({ user }) {
  return (
    <div className="flex flex-col h-full bg-[#f7f8f9]">
      {/* Header */}
      <div className="bg-white py-4 px-6 border-b border-gray-100 flex items-center justify-start h-16 shrink-0">
        <h1 className="text-xl font-medium text-[#1D2226]">Account Settings</h1>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar">
        {/* Profile Info Section */}
        <div className="p-6">
          <div className="flex items-start gap-5">
            <div className="relative">
              {/* Blank profile photo placeholder */}
              <div className="w-20 h-20 rounded-full bg-gray-200 border border-gray-100 flex items-center justify-center overflow-hidden">
                <svg className="w-12 h-12 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                </svg>
              </div>
              <div className="absolute bottom-0 right-0 w-6 h-6 bg-[#6C25FF] rounded-full flex items-center justify-center border-2 border-white">
                <span className="text-white text-[10px]">📷</span>
              </div>
            </div>
            <div className="flex flex-col pt-2">
              <h2 className="text-lg font-bold text-[#1D2226] leading-tight capitalize">
                {user?.name || "Guest User"}
              </h2>
              <p className="text-[#1D2226] text-sm mt-0.5 opacity-80">
                {user?.email || "guest@example.com"}
              </p>
            </div>
          </div>

          <div className="mt-6">
            <p className="text-[#1D2226] text-sm leading-relaxed opacity-90">
              Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-dashed border-gray-300 mx-4 mt-2"></div>
      </div>
    </div>
  );
}
