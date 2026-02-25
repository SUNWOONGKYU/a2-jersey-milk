import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(null)

  const faqs = [
    {
      q: 'A2 우유가 뭔가요? 일반 우유와 뭐가 다른가요?',
      a: '우유에 들어 있는 베타카제인 단백질에는 A1형과 A2형 두 가지가 있습니다. 일반 시판 우유에는 A1과 A2가 섞여 있는 반면, A2 우유는 A2 베타카제인만 함유합니다. 송영신목장은 유전자 검사를 통해 A2A2 유전형이 확인된 저지종 젖소만 사육하여 100% A2 우유를 생산합니다.'
    },
    {
      q: '우유만 마시면 배가 아프거나 속이 불편한데, A2 우유도 그런가요?',
      a: '우유를 마시면 속이 불편한 원인은 크게 두 가지입니다. 하나는 유당불내증이고, 다른 하나는 A1 베타카제인에 대한 소화 민감 반응입니다. A2 우유는 A1을 포함하지 않기 때문에, 후자가 원인인 분들에게 편안한 대안이 될 수 있습니다.'
    },
    {
      q: 'A2 우유는 아이에게 먹여도 안전한가요?',
      a: 'A2 우유는 일반 우유와 동일한 영양 성분을 갖추고 있습니다. 호주, 뉴질랜드 등에서는 이미 영유아 분유에도 A2 원유가 널리 사용되고 있습니다. 단, 12개월 미만 영아에게는 모유 또는 분유가 우선입니다.'
    },
    {
      q: '한국에서 A2 저지우유는 송영신목장만 생산하나요?',
      a: '현재 한국에서 A2 우유를 생산하는 곳은 극소수입니다. A2 단백질 + 저지종 + 헤이밀크의 세 가지 프리미엄 조건을 동시에 충족하는 곳은 송영신목장이 유일합니다.'
    },
    {
      q: 'A2 우유가 일반 우유보다 비싼 이유는 무엇인가요?',
      a: 'A2 우유 생산에는 상당한 추가 비용이 발생합니다. 첫째, 모든 젖소의 유전자 검사를 통해 A2A2 유전형만 선별해야 합니다. 둘째, 국내에서 희귀한 저지종을 전문 사육합니다. 셋째, 사일리지 대신 비용이 더 높은 건초를 급여합니다.'
    }
  ]

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-16 text-gray-800">
          자주 묻는 질문
        </h2>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition"
            >
              <button
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                className="w-full px-6 py-4 flex justify-between items-center hover:bg-gray-50 transition"
              >
                <h3 className="text-lg font-semibold text-gray-800 text-left">
                  {faq.q}
                </h3>
                <ChevronDown
                  className={`w-5 h-5 text-milk-green transition-transform ${
                    openIdx === idx ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {openIdx === idx && (
                <div className="px-6 py-4 bg-milk-cream border-t border-gray-200">
                  <p className="text-gray-700 leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
