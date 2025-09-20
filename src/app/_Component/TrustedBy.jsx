import Image from 'next/image'
import React from 'react'

const TrustedBy = () => {
  return (
    <>
     <section className="py-16 bg-white">
      <div className="container mx-auto text-center px-6 md:px-12">
        {/* العنوان */}
        <h2 className="text-xl md:text-2xl font-semibold text-purple-800 mb-10">
          Join over <span className="font-bold">13+ businesses</span> worldwide who trust <br />
          Circle to power their communities.
        <div className="w-28 h-1 bg-purple-500 mx-auto mt-4 rounded"></div>
        </h2>


        {/* اللوجوهات */}
        <div className="flex flex-wrap justify-center items-center gap-18 lg:gap-40">
          <Image src="/TOEFL.png" alt="Salesloft" width={120} height={30} />
          <Image src="/tocnologe.png" alt="Tatari" width={120} height={30} />
          <Image src="/Harvard.png" alt="Vercel" width={120} height={30} />
          <Image src="/MIT.png" alt="Cal.com" width={120} height={30} />
        </div>
      </div>
    </section>
    </>
  )
}

export default TrustedBy