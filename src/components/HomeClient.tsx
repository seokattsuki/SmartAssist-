'use client'
import React from 'react'
import { motion } from 'framer-motion';

type HomeClientProps = {
  email: string;
}

function HomeClient({ email }: HomeClientProps) {

  const handleLogin = () => {
    window.location.href = '/api/auth/login';
  }

  // get first letter before @ and make uppercase
  const firstLetter = email
    ? email.split('@')[0].charAt(0).toUpperCase()
    : '';

  return (
    <div className="min-h-screen bg-linear-to-br from-white to-zinc-50 text-zinc-900 overflow-x-hidden">

      {/* Navbar */}
      <motion.div
        initial={{ y: -50 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: 'easeInOut' }}
        className="fixed top-0 left-0 w-full z-50 bg-white/70 backdrop-blur-xl border-b border-zinc-200"
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

          <div className="text-lg font-semibold tracking-tight">
            Support <span className="text-zinc-400">AI</span>
          </div>

          {email ? (
            <button
              className="w-10 h-10 rounded-full
              bg-black text-white
              flex items-center justify-center
              font-semibold
              ring-2 ring-zinc-300 ring-offset-2
              hover:scale-105 transition"
            >
              {firstLetter}
            </button>
          ) : (
            <button
              onClick={handleLogin}
              className="px-5 py-2 rounded-full
              bg-black text-white text-sm font-medium
              hover:bg-zinc-800 transition disabled:opacity-60
              flex items-center gap-2"
            >
              Login
            </button>
          )}

        </div>
      </motion.div>

    </div>
  )
}

export default HomeClient;
