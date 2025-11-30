import React, { useState, useEffect } from 'react'

const QUOTES = [
  { text: "Success is the sum of small efforts repeated day in and day out.", author: "Robert Collier" },
  { text: "The future depends on what you do today.", author: "Mahatma Gandhi" },
  { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
  { text: "Education is the passport to the future.", author: "Malcolm X" },
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { text: "Your limitation—it's only your imagination.", author: "Unknown" },
  { text: "Great things never come from comfort zones.", author: "Unknown" },
  { text: "Dream it. Wish it. Do it.", author: "Unknown" }
]

export default function MotivationalBanner() {
  const [currentQuote, setCurrentQuote] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuote((prev) => (prev + 1) % QUOTES.length)
    }, 8000) // Change quote every 8 seconds

    return () => clearInterval(interval)
  }, [])

  const quote = QUOTES[currentQuote]

  const bannerStyle = {
    background: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
    borderRadius: 16,
    padding: 24,
    marginBottom: 24,
    position: 'relative',
    overflow: 'hidden',
    boxShadow: '0 8px 20px rgba(252, 182, 159, 0.3)',
    transition: 'all 0.5s ease'
  }

  const quoteTextStyle = {
    fontSize: 18,
    fontWeight: 600,
    color: '#7c2d12',
    marginBottom: 8,
    fontStyle: 'italic'
  }

  const authorStyle = {
    fontSize: 14,
    color: '#9a3412',
    fontWeight: 500
  }

  const dotsStyle = {
    display: 'flex',
    gap: 6,
    marginTop: 16,
    justifyContent: 'center'
  }

  const dotStyle = (active) => ({
    width: active ? 24 : 8,
    height: 8,
    borderRadius: 4,
    background: active ? '#9a3412' : 'rgba(124, 45, 18, 0.3)',
    transition: 'all 0.3s ease',
    cursor: 'pointer'
  })

  return (
    <div style={bannerStyle}>
      <div style={{ position: 'relative', zIndex: 1, maxWidth: '100%' }}>
        <div style={quoteTextStyle}>"{quote.text}"</div>
        <div style={authorStyle}>— {quote.author}</div>
      </div>
      <div style={dotsStyle}>
        {QUOTES.map((_, index) => (
          <div
            key={index}
            style={dotStyle(index === currentQuote)}
            onClick={() => setCurrentQuote(index)}
          />
        ))}
      </div>
    </div>
  )
}
