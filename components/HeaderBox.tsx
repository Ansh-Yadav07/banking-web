'use client'

import { motion } from 'framer-motion'

interface HeaderBoxProps {
  type?: 'title' | 'greeting'
  title: string
  subtext: string
  user?: string
}

const HeaderBox = ({ type = 'title', title, subtext, user }: HeaderBoxProps) => {
  return (
    <motion.div
      className="header-box"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <h1 className="header-box-title">
        {title}
        {type === 'greeting' && (
          <span
            className="ml-2"
            style={{
              background: 'linear-gradient(135deg, #a78bfa, #818cf8, #60a5fa)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            {user}
          </span>
        )}
      </h1>
      <p className="header-box-subtext">{subtext}</p>
    </motion.div>
  )
}

export default HeaderBox