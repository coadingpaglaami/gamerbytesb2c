import { ArrowRight } from 'lucide-react'
import React from 'react'

export default function page() {
  return (
    <div className="min-h-screen bg-white">
      <div className='max-w-[1920px] mx-auto'>

        {/* Main Hero Section */}
        <div className="px-4 py-8 lg:py-16">
          <div className="grid gap-8 items-center">
            <div className="space-y-6">
              <div>
                <h1 className="text-6xl lg:text-8xl w-fit font-[900] text-gray-900 leading-tight">
                  UNLOCK YOUR FULL GAME
                </h1>
                <div className='flex gap-5 w-full'>
                  <div className='w-full md:w-auto'>
                    <h1 className="text-6xl lg:text-8xl font-[900] text-orange-500 leading-tight">
                      POTENTIAL
                    </h1>
                    <div className='grid gap-5'>
                      <p className="text-gray-600 text-lg max-w-md leading-relaxed">
                        From beginners to aspiring athletes, we provide step-by-step
                        training, skill development, and mentorship to help you
                        succeed in sports
                      </p>

                      <button className="bg-orange-500 w-fit hover:bg-orange-600 text-white font-semibold px-8 py-3 rounded-lg transition-colors duration-200 text-md">
                        Join Academy
                      </button>
                      <div className="bg-gradient-to-br from-green-400 to-green-600 rounded-2xl overflow-hidden shadow-2xl">
                        <img
                          src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                          alt="Soccer players in action on field"
                          className="w-full h-64 md: lg:h-80 object-cover"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Right Image - Soccer Scene */}
                  <div className="relative mt-4 hidden md:block">
                    <div className="bg-gradient-to-br h-full from-green-400 to-green-600 rounded-2xl overflow-hidden shadow-2xl">
                      <img
                        src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                        alt="Soccer players in action on field"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Company Overview Section */}
        <div className='px-4 py-8 lg:py-16'>
          <h2 className='text-4xl lg:text-6xl text-[black] text-center font-[900] mb-12'>Company Overview</h2>
          <div className='relative w-full pb-[56.25%] h-0 overflow-hidden rounded-lg'>
            <iframe
              className='absolute top-0 left-0 w-full h-full rounded-lg'
              src="https://www.youtube.com/embed/z4S3fVtyCFc?si=7Ebf6jqw1qkGvyW7"
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen>
            </iframe>
          </div>
        </div>
      </div>

      {/* Sponsors Section */}
      <div className='w-full bg-[black] py-16 lg:py-24'>
        <div className='max-w-[1920px] mx-auto px-4'>
          <h2 className='text-4xl lg:text-6xl text-white text-center font-[900] mb-16'>
            OUR SPONSORS
          </h2>

          <div className='space-y-12'>
            {/* Top Row - 4 logos */}
            <div className='grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12'>
              <div className='flex items-center justify-center rounded-lg p-6 h-28 lg:h-40'>
                <img
                  src="/landing-page-icons/image-1.svg"
                  alt="Nike"
                  className='max-h-full max-w-full object-contain'
                />
              </div>
              <div className='flex items-center justify-center rounded-lg p-6 h-28 lg:h-40'>
                <img
                  src="/landing-page-icons/image-2.svg"
                  alt="Adidas"
                  className='max-h-full max-w-full object-contain'
                />
              </div>
              <div className='flex items-center justify-center rounded-lg p-6 h-28 lg:h-40'>
                <img
                  src="/landing-page-icons/image-3.svg"
                  alt="Puma"
                  className='max-h-full max-w-full object-contain'
                />
              </div>
              <div className='flex items-center justify-center rounded-lg p-6 h-28 lg:h-40'>
                <img
                  src="/landing-page-icons/image-4.svg"
                  alt="Under Armour"
                  className='max-h-full max-w-full object-contain'
                />
              </div>
            </div>

            {/* Bottom Row - 3 logos centered */}
            <div className='grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 max-w-4xl mx-auto'>
              <div className='flex items-center justify-center rounded-lg p-6 h-28 lg:h-40'>
                <img
                  src="/landing-page-icons/image-5.svg"
                  alt="Reebok"
                  className='max-h-full max-w-full object-contain'
                />
              </div>
              <div className='flex items-center justify-center rounded-lg p-6 h-28 lg:h-40'>
                <img
                  src="/landing-page-icons/image-6.svg"
                  alt="New Balance"
                  className='max-h-full max-w-full object-contain'
                />
              </div>
              <div className='flex items-center justify-center rounded-lg p-6 h-28 lg:h-40'>
                <img
                  src="/landing-page-icons/image-7.svg"
                  alt="Asics"
                  className='max-h-full max-w-full object-contain'
                />
              </div>
            </div>
          </div>
        </div>
      </div>




      {/* why choose us section */}
      {/* why choose us section */}
      <div className='w-full bg-gradient-to-br text-[black] from-gray-50 to-white py-20 lg:py-32'>
        <div className='max-w-7xl mx-auto px-4 lg:px-8'>
          <div className='text-center mb-16'>
            <h1 className='text-4xl lg:text-6xl font-bold text-gray-900 mb-6'>
              Why Choose Us?
            </h1>
          </div>

          <div className='grid lg:grid-cols-2 gap-16 items-center'>
            {/* Image Section */}
            <div className='relative order-2 lg:order-1'>
              <div className='relative z-10'>
                <img
                  src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                  alt="Soccer players in action on field"
                  className="w-full h-[400px] lg:h-[500px] object-cover rounded-2xl shadow-2xl"
                />
              </div>
              <div className='absolute bottom-0 right-0 lg:-bottom-8 lg:-right-8 z-50'>
                <img
                  src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                  alt="Soccer players in action on field"
                  className="w-[200px] h-[250px] lg:w-[280px] lg:h-[350px] object-cover rounded-2xl shadow-xl opacity-90"
                />
              </div>
              {/* Decorative elements */}
            </div>

            {/* Content Section */}
            <div className='order-1 lg:order-2 space-y-8'>
              <p>
                At our Sports Learning Academy, we provide expert coaching from certified trainers, personalized programs designed for every age and skill level, world-class facilities with modern equipment, a strong focus on discipline, teamwork, and sportsmanship, and a proven track record of helping athletes grow their skills and transform into champions......
              </p>

              <div className='pt-4'>


                <button className='group bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-lg flex items-center space-x-3'>
                  <span>Learn More</span>
                  <svg className='w-5 h-5 group-hover:translate-x-1 transition-transform duration-300' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M17 8l4 4m0 0l-4 4m4-4H3' />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}