import { useState } from 'react'
import { Menu, X } from 'lucide-react'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="text-2xl font-bold text-milk-green">
          A2 Jersey Milk
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 items-center">
          <a href="#" className="text-gray-700 hover:text-milk-green transition">HOME</a>
          <a href="#" className="text-gray-700 hover:text-milk-green transition">목장소개</a>
          <a href="#" className="text-gray-700 hover:text-milk-green transition">Why 송영신목장</a>
          <a href="#" className="text-gray-700 hover:text-milk-green transition">제품</a>
          <a href="#" className="text-gray-700 hover:text-milk-green transition">미디어</a>
          <button className="bg-milk-green text-white px-6 py-2 rounded hover:bg-opacity-90 transition">
            문의하기
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-4 py-4 flex flex-col gap-4">
            <a href="#" className="text-gray-700 hover:text-milk-green">HOME</a>
            <a href="#" className="text-gray-700 hover:text-milk-green">목장소개</a>
            <a href="#" className="text-gray-700 hover:text-milk-green">Why 송영신목장</a>
            <a href="#" className="text-gray-700 hover:text-milk-green">제품</a>
            <a href="#" className="text-gray-700 hover:text-milk-green">미디어</a>
            <button className="bg-milk-green text-white px-6 py-2 rounded w-full">
              문의하기
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
