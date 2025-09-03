import React from 'react'

const Hero = () => {
    return (
        <div className=''>
            <div className="diff container px-4 mx-auto max-w-screen-2xl xl:px-9 h-[70vh]">
                <div className="diff-item-1">
                    <div className="grid text-sm font-black bg-primary text-primary-content place-content-center h-full md:text-7xl lg:text-9xl">
                        Pizza hut
                    </div>
                </div>
                <div className="diff-item-2">
                    <div className="grid text-sm font-black bg-base-200 place-content-center h-full md:text-6xl lg:text-9xl">
                        Order Now!
                    </div>
                </div>
                <div className="diff-resizer"></div>
            </div>
        </div>
    )
}

export default Hero
