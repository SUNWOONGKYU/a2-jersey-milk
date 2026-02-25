export default function Hero() {
  return (
    <section className="relative w-full h-screen overflow-hidden flex items-center justify-center">
      {/* Background Image */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)),
                           url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080"><defs><linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:%235a4a42;stop-opacity:1" /><stop offset="100%" style="stop-color:%237a6a62;stop-opacity:1" /></linearGradient></defs><rect width="1920" height="1080" fill="url(%23grad)"/></svg>')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      ></div>

      {/* Content */}
      <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
        <div className="text-sm font-semibold tracking-widest mb-4 uppercase" style={{color: '#4dbb5f'}}>
          Song Young Shin
        </div>
        <h1 className="text-6xl md:text-8xl font-bold mb-6 tracking-tight">
          MILK ROAD
        </h1>
        <p className="text-xl md:text-2xl text-gray-100 mb-12 font-light">
          송영신목장의 재생농업부터 A2 저지 우유까지
        </p>
        <button
          className="px-8 py-4 rounded-lg text-lg font-bold transition transform hover:scale-105"
          style={{backgroundColor: '#1e7c51', color: 'white'}}
        >
          제품 보기
        </button>
      </div>

      {/* Wave Divider */}
      <div className="absolute bottom-0 left-0 right-0 z-20">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-24">
          <path d="M0,50 Q300,20 600,50 T1200,50 L1200,120 L0,120 Z" fill="#f5f1eb"></path>
        </svg>
      </div>
    </section>
  )
}
