import { Leaf, Award, Wind, Recycle } from 'lucide-react'

export default function Features() {
  const features = [
    {
      icon: Leaf,
      title: 'MADE BY SOIL',
      subtitle: 'Save our soil, save us',
      description: '건강한 토양이 건강한 우유를 만듭니다. 송영신목장은 재생농업을 통해 토양을 살리고, 생명을 키웁니다.',
      color: '#e8f5e9'
    },
    {
      icon: Award,
      title: 'JERSEY A2',
      subtitle: '영국 왕실의 우유',
      description: '100% 순종 저지 품종의 A2 유전자. 높은 단백질과 지방 함량으로 프리미엄 우유를 생산합니다.',
      color: '#fff9c4'
    },
    {
      icon: Wind,
      title: 'HAY MILK',
      subtitle: '발효사료 제로, 건초 위주',
      description: '건초와 풀 위주 곡물 사료 최소화. 비린내 없는 깨끗한 우유를 만듭니다.',
      color: '#f0f4c3'
    },
    {
      icon: Recycle,
      title: 'AFTER MILK',
      subtitle: '우유 생산 후, 자연으로',
      description: '유기물을 퇴비화하여 다시 땅으로 돌려보냅니다. 순환 농법으로 지속 가능한 낙농을 실천합니다.',
      color: '#e0f2f1'
    }
  ]

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-5xl font-bold text-center mb-6 text-gray-900">
          우리의 차별점
        </h2>
        <p className="text-center text-gray-600 text-lg mb-16 max-w-2xl mx-auto">
          ON FARM MILK PROCESSOR - 단일목장 단일우유
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => {
            const Icon = feature.icon
            return (
              <div
                key={idx}
                className="rounded-xl p-8 shadow-md hover:shadow-xl transition transform hover:-translate-y-1"
                style={{backgroundColor: feature.color}}
              >
                <div className="flex justify-center mb-6">
                  <Icon className="w-14 h-14" style={{color: '#1e7c51'}} />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2 text-center">
                  {feature.title}
                </h3>
                <p style={{color: '#1e7c51'}} className="font-semibold text-center mb-4 text-sm">
                  {feature.subtitle}
                </p>
                <p className="text-gray-700 text-center text-sm leading-relaxed font-light">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>

        <div
          className="mt-16 text-white rounded-xl p-12 text-center shadow-lg"
          style={{backgroundColor: '#1e7c51'}}
        >
          <h3 className="text-3xl font-bold mb-4">
            ON FARM MILK PROCESSOR
          </h3>
          <p className="text-lg font-light">
            자체 목장형 유가공 공장에서 당일 착유한 신선한 우유를 가공하여 프리미엄 우유를 공급합니다.
          </p>
        </div>
      </div>
    </section>
  )
}
