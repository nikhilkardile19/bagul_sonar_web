import { useState } from 'react'
import { imgUrl, imgSrcSet } from '../lib/helpers'

// Responsive image with a soft placeholder while loading and a graceful
// fallback if the photo can't be fetched.
export default function Img({ src, alt = '', w = 1000, sizes = '100vw', className = '', imgClassName = '', position = 'center', eager = false }) {
  const [state, setState] = useState('loading')
  const pos = /\b(absolute|fixed)\b/.test(className) ? '' : 'relative'
  return (
    <div className={`${pos} overflow-hidden bg-[#E6DAC6] ${className}`}>
      {state !== 'error' ? (
        <img
          src={imgUrl(src, w)}
          srcSet={imgSrcSet(src)}
          sizes={sizes}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => setState('ok')}
          onError={() => setState('error')}
          style={{ objectPosition: position }}
          className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-700 ${state === 'ok' ? 'opacity-100' : 'opacity-0'} ${imgClassName}`}
        />
      ) : (
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-[#EADFCB] via-[#DCC8A6] to-[#C9AE80]" />
      )}
    </div>
  )
}
