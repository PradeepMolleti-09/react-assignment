export default function Card({ image, title, subtitle, price, onClick }) {
  return (
    <div 
      onClick={onClick}
      className="group relative flex flex-col justify-end bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer h-64 border border-gray-100"
    >
      <div className="absolute inset-0 z-0">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/80"></div>
      </div>
      
      <div className="relative z-10 p-5 flex flex-col gap-1 w-full">
        <h3 className="text-white font-bold text-xl leading-tight truncate">{title}</h3>
        <p className="text-gray-300 text-sm font-medium">{subtitle}</p>
        
        {price && (
          <div className="mt-2 inline-flex items-center px-3 py-1 bg-white/20 backdrop-blur-md rounded-full w-fit">
            <span className="text-white text-sm font-semibold">{price}</span>
          </div>
        )}
      </div>
    </div>
  );
}
