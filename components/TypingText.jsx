import { Text, StyleSheet } from 'react-native'
import { useEffect, useState } from 'react'
import { useColorScheme } from '@/hooks/use-color-scheme'

export default function TypingText({ texts }) {
  const [textIndex, setTextIndex] = useState(0)
  const [displayedText, setDisplayedText] = useState('')
  const [charIndex, setCharIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)
  const isDark = useColorScheme() === 'dark'

  useEffect(() => {
    const currentText = texts[textIndex]

    let timeout

    if (!deleting && charIndex <= currentText.length) {
      timeout = setTimeout(() => {
        setDisplayedText(currentText.slice(0, charIndex))
        setCharIndex(prev => prev + 1)
      }, 80)
    }

    if (deleting && charIndex >= 0) {
      timeout = setTimeout(() => {
        setDisplayedText(currentText.slice(0, charIndex))
        setCharIndex(prev => prev - 1)
      }, 50)
    }

    if (charIndex === currentText.length + 1) {
      timeout = setTimeout(() => setDeleting(true), 800)
    }

    if (deleting && charIndex === -1) {
      setDeleting(false)
      setTextIndex((prev) => (prev + 1) % texts.length)
      setCharIndex(0)
    }

    return () => clearTimeout(timeout)
  }, [charIndex, deleting, textIndex])

  return (
    <Text style={[styles.text, { color: isDark ? '#fff' : '#000' }]}>
      {displayedText}
      <Text style={[styles.cursor, { color: isDark ? '#fff' : '#000' }]}>|</Text>
    </Text>
  )
}

const styles = StyleSheet.create({
  text: {
    fontSize: 26,
    fontWeight: '700',
    color: '#fff',
    textAlign: 'center',
  },
  cursor: {
    opacity: 0.7,
  },
})
