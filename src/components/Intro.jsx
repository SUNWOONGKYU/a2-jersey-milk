export default function Intro() {
  return (
    <section style={{backgroundColor: '#f5f1eb'}} className="py-16 md:py-28">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left - Logo/Image */}
          <div className="flex justify-center">
            <div
              className="w-64 h-64 rounded-lg flex items-center justify-center text-white text-4xl font-bold shadow-lg"
              style={{
                background: 'linear-gradient(135deg, #1e7c51 0%, #8b7355 100%)',
                boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
              }}
            >
              <div className="text-center">
                <div className="text-sm font-light tracking-widest mb-2">A2 JERSEY</div>
                <div className="text-5xl font-bold">HAY MILK</div>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-gray-900 leading-tight">
              송영신목장의 홈페이지에<br />오신 것을 환영합니다.
            </h2>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed font-light">
              건강한 흙에서 시작된 순환의 철학은 풍성한 목초와 행복한 젖소, 그리고 완벽한 우유로 이어집니다.
            </p>
            <p className="text-lg text-gray-700 mb-10 leading-relaxed font-light">
              송영신목장의 이야기를 통해 환경과 자연, 생태계 순환의 진정한 가치를 함께 알아보세요.
            </p>
            <button
              className="px-10 py-4 rounded-lg font-bold text-white transition transform hover:scale-105"
              style={{backgroundColor: '#1e7c51'}}
            >
              더 알아보기
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
