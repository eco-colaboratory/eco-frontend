'use client'

import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUp } from 'lucide-react'

export function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false)
  // Trang chủ đã có dải tab của cuốn sách để quay về đầu
  const isHome = usePathname() === '/'

  // Theo dõi vị trí cuộn để ẩn/hiện nút
  useEffect(() => {
    const toggleVisibility = () => {
      // Chân trang đã có sẵn liên kết lên đầu, nút này sẽ che mất chữ
      const footer = document.querySelector('footer')?.getBoundingClientRect().top ?? Infinity
      if (window.scrollY > window.innerHeight * 1.5 && footer > window.innerHeight - 80) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }
    }

    window.addEventListener('scroll', toggleVisibility)
    return () => window.removeEventListener('scroll', toggleVisibility)
  }, [])

  // Cuộn mượt lên đầu trang
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  return (
    <AnimatePresence>
      {isVisible && !isHome && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.2 }}
          onClick={scrollToTop}
          type="button"
          aria-label="Cuộn lên đầu trang"
          className="btn-game btn-sm fixed! bottom-5 right-5 z-40 size-12 p-0!"
        >
          <ArrowUp aria-hidden />
        </motion.button>
      )}
    </AnimatePresence>
  )
}
