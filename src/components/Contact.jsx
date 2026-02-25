import { useState } from 'react'
import { Mail, Phone, MapPin } from 'lucide-react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
    setFormData({ name: '', email: '', message: '' })
  }

  return (
    <section className="py-20 md:py-28 text-white" style={{backgroundColor: '#1e7c51'}}>
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-16">
          {/* Left - Contact Info */}
          <div>
            <h2 className="text-4xl font-bold mb-8">
              송영신목장의<br />문을 두드려보세요.
            </h2>
            <p className="text-lg mb-12 text-gray-100">
              궁금한 사항이 있다면 언제라도 문의주세요. 빠른시간내에 연락드리겠습니다.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <Phone className="w-6 h-6 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-semibold">전화</p>
                  <p className="text-gray-100">010-6205-3150</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-semibold">주소</p>
                  <p className="text-gray-100">경기도 안성시 미양면 역전길 14-42</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail className="w-6 h-6 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-semibold">사업자등록번호</p>
                  <p className="text-gray-100">112-37-22792</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Contact Form */}
          <div className="bg-white bg-opacity-10 rounded-xl p-8 backdrop-blur-sm">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold mb-2">이름</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg bg-white bg-opacity-20 border border-white border-opacity-30 text-white placeholder-gray-200 focus:outline-none focus:border-white"
                  placeholder="이름을 입력하세요"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">이메일</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg bg-white bg-opacity-20 border border-white border-opacity-30 text-white placeholder-gray-200 focus:outline-none focus:border-white"
                  placeholder="이메일을 입력하세요"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">메시지</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="4"
                  className="w-full px-4 py-3 rounded-lg bg-white bg-opacity-20 border border-white border-opacity-30 text-white placeholder-gray-200 focus:outline-none focus:border-white resize-none"
                  placeholder="메시지를 입력하세요"
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-white text-milk-green font-bold py-3 rounded-lg hover:bg-opacity-90 transition"
              >
                제출하기
              </button>

              {submitted && (
                <div className="bg-green-400 bg-opacity-20 border border-green-400 rounded-lg p-4 text-center">
                  <p className="font-semibold">제출해주셔서 감사합니다!</p>
                  <p className="text-sm">담당자 확인 후 연락드리겠습니다.</p>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
