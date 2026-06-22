import React from 'react'

function Container({ children, className = '' }) {
  return (
    <div className={`min-h-screen h-auto pt-32 px-6 xl:px-33 pb-10 ${className}`}>
      {children}
    </div>
  )
}

export default Container
