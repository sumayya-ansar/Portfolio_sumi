import { assets, serviceData } from '@/assets/assets'
import Image from 'next/image'
import React from 'react'
import { motion } from 'framer-motion'


const Services = () => {

    return (
        <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            id='services' className='w-full px-[12%] py-10 scroll-mt-20'>
            <motion.h4
                initial={{ y: -20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.5 }}

                className='text-center mb-2 text-lg font-Ovo'>
                My Expertise
            </motion.h4>
            <motion.h2
                initial={{ y: -20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.5 }}

                className='text-center text-5xl font-ovo'>My Services</motion.h2>
            <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0., duration: 0.5 }}


                className='text-center max-w-2xl mx-auto mt-5 mb-12 font-Ovo'>
                I am a passionate Next.js and React.js developer with
                strong experience in building responsive,
                user-friendly, and performance-optimized web applications.
            </motion.p>
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.9, duration: 0.6 }}
                className="grid grid-cols-auto gap-6 my-10"
            >
                {serviceData.map(({ icon: Icon, title, description, link }, index) => (
                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        key={index}
                        className="
        border border-gray-400 rounded-lg
        px-8 py-12 cursor-pointer duration-500
        hover:-translate-y-1 hover:bg-lightHover hover:shadow-black
        dark:hover:bg-darkHover dark:hover:shadow-white
        flex flex-col h-full
      "
                    >
                        <Icon
                            size={40}
                            className="text-indigo-600 mb-4 dark:text-pink-400"
                        />

                        <h3 className="text-lg my-4 text-gray-700 dark:text-white">
                            {title}
                        </h3>

                        <p className="text-sm text-gray-600 leading-5 dark:text-white/80">
                            {description}
                        </p>

                        {/* Read more always at bottom */}
                        <a
                            href={link}
                            className="flex items-center gap-2 text-sm mt-auto pt-6"
                        >
                            Read more
                            <Image src={assets.right_arrow} alt="" className="w-4" />
                        </a>
                    </motion.div>
                ))}
            </motion.div>

        </motion.div>
    )
}

export default Services