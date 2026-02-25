export default function Products() {
  const products = [
    {
      name: 'A2 JERSEY HAY MILK',
      specs: '750ml (694.5kcal) / 180ml (166kcal)',
      description: 'HEY! HAY MILK 카페에서 먼저 만나보세요',
      bgColor: '#e8f0f7'
    },
    {
      name: 'A2 JERSEY ICE CREAM',
      description: '이제 홋카이도까지 갈 필요없습니다.',
      details: '한국에서 맛볼 수 있는 100% A2 저지 우유로 만든 시그니처 소프트 아이스크림',
      bgColor: '#f7e8f0'
    },
    {
      name: 'PRODUCT',
      subtitle: '프리미엄 유제품',
      description: 'A2 저지 우유, 요거트, 카이막. 송영신목장의 다양한 프리미엄 제품을 만나보세요.',
      bgColor: '#f5f1eb'
    }
  ]

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-5xl font-bold text-center mb-6 text-gray-900">
          우리의 제품들
        </h2>
        <p className="text-center text-gray-600 text-lg mb-16 max-w-2xl mx-auto">
          프리미엄 A2 저지 유제품의 모든 것
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {products.map((product, idx) => (
            <div
              key={idx}
              className="rounded-lg shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2 overflow-hidden"
              style={{backgroundColor: product.bgColor}}
            >
              {/* Image Placeholder */}
              <div
                className="w-full h-48"
                style={{
                  background: `linear-gradient(135deg, #${Math.floor(Math.random()*16777215).toString(16)} 0%, #${Math.floor(Math.random()*16777215).toString(16)} 100%)`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontSize: '14px'
                }}
              >
                상품 이미지
              </div>

              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {product.name}
                </h3>
                {product.subtitle && (
                  <p style={{color: '#1e7c51'}} className="font-semibold mb-4">{product.subtitle}</p>
                )}
                {product.specs && (
                  <p className="text-sm text-gray-600 mb-4 font-medium">{product.specs}</p>
                )}
                <p className="text-gray-700 mb-6 font-light">
                  {product.description}
                </p>
                {product.details && (
                  <p className="text-sm text-gray-600 mb-6 font-light">
                    {product.details}
                  </p>
                )}
                <button
                  className="w-full py-3 rounded-lg font-bold text-white transition"
                  style={{backgroundColor: '#1e7c51'}}
                >
                  자세히 보기
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
