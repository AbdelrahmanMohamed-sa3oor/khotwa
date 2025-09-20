import React from 'react'

const Title = ({ 
  title, 
  align = "center", 
  size = "text-3xl", 
  color = "text-purple-800", 
  decoration = true 
}) => {
  return (
    <div className={`mb-12 text-${align}`}>
      <div className="flex items-center justify-center gap-2">
        {/* {icon && <span className="text-purple-600 text-4xl">{icon}</span>} */}
        <h2 className={`${size} font-bold ${color}`}>
          {title}
        </h2>
      </div>
      
     
      {decoration && (
        <div className="w-28 h-1 bg-purple-500 mx-auto mt-4 rounded"></div>
      )}
    </div>
  )
}

export default Title
