import { useRef } from 'react'

export default function Tilt({
  as: Tag = 'div',
  className = '',
  strength = 8,
  children,
  ...rest
}) {
  const ref = useRef(null)

  function handlePointerMove(event) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const node = ref.current
    if (!node) return
    const rect = node.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width
    const y = (event.clientY - rect.top) / rect.height
    node.style.setProperty('--ry', `${(x - 0.5) * strength}deg`)
    node.style.setProperty('--rx', `${(0.5 - y) * strength}deg`)
    node.style.setProperty('--mx', `${x * 100}%`)
    node.style.setProperty('--my', `${y * 100}%`)
  }

  function resetTilt() {
    const node = ref.current
    if (!node) return
    node.style.setProperty('--rx', '0deg')
    node.style.setProperty('--ry', '0deg')
    node.style.setProperty('--mx', '50%')
    node.style.setProperty('--my', '50%')
  }

  return (
    <Tag
      ref={ref}
      className={`tilt ${className}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      onPointerCancel={resetTilt}
      {...rest}
    >
      {children}
    </Tag>
  )
}
