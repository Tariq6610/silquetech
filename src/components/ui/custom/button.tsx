import React from 'react'
import { HoverBorderGradient } from '../hover-border-gradient'

const CustomButton = ({children, className} : {children: React.ReactNode, className?: string}) => {
  return (
      <HoverBorderGradient
        containerClassName=""
        as="button"
        className=""
      >
        <span>{children}</span>
      </HoverBorderGradient>
  )
}

export default CustomButton