import { Facebook, Globe, Instagram, Youtube } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-milk-green">
              A2 Jersey Milk
            </h3>
            <p className="text-gray-400 text-sm">
              건강한 토양에서 시작되는 순환농업의 철학으로 프리미엄 유제품을 생산합니다.
            </p>
          </div>

          {/* Menu */}
          <div>
            <h4 className="font-bold mb-4">메뉴</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-milk-green transition">홈</a></li>
              <li><a href="#" className="hover:text-milk-green transition">목장소개</a></li>
              <li><a href="#" className="hover:text-milk-green transition">제품</a></li>
              <li><a href="#" className="hover:text-milk-green transition">미디어</a></li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="font-bold mb-4">소셜 미디어</h4>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-milk-green transition">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-milk-green transition">
                <Globe size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-milk-green transition">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-milk-green transition">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h4 className="font-bold mb-4">인증</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>✓ 동물복지 1호</li>
              <li>✓ 저탄소 1호</li>
              <li>✓ 가축행복농장</li>
              <li>✓ 깨끗한목장</li>
            </ul>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
          <p className="mb-2">
            A2 Jersey Hay Milk – From Soil to Soul. Save Our Soil, Save Us.
          </p>
          <p className="mb-4">
            경기도 안성시 미양면 역전길 14-42 | 사업자등록번호: 112-37-22792
          </p>
          <p>
            Copyright © 2025 Song Young Shin Dairy Farm. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
