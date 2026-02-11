'use client'

import Image, { ImageProps } from 'next/image'

export const payloadImageLoader = ({
  src,
  width,
  quality,
}: {
  src: string
  width: number
  quality?: number
}) => {
  return `${src}?width=${width}&quality=${quality || 75}`
}

export function PayloadImage({ alt, ...props }: ImageProps) {
  return <Image alt={alt} {...props} loader={payloadImageLoader} />
}
