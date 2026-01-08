import { assets, infoList, toolsData } from '@/assets/assets'
import Image from 'next/image'
import React from 'react'
import { motion } from 'framer-motion'

const About = ({ isDarkMode }) => {
    return (
        <motion.div id='about' className='w-full px-[12%] py-10 scroll-mt-20'
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}

        >
            <motion.h4 className='text-center mb-2 text-lg'
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}

            >
                Introduction
            </motion.h4>
            <motion.h2 className='text-center text-5xl'
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}


            >About me</motion.h2>

            <motion.div className='flex w-full flex-col lg:flex-row items-center
        gap-20 my-20'

                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.8 }}


            >
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                    className="w-64 sm:w-80 max-w-none p-[3px] rounded-3xl
             bg-gradient-to-br from-gray-600 via-blue-300 to-indigo-500"
                >
                    <Image
                        src={assets.user_image}
                        alt="user"
                        className="w-full rounded-3xl bg-white"
                    />
                </motion.div>

                <motion.div className='flex-1'
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.8 }}


                >
                    <p className='mb-10 max-w-2xl justify-end'>
                        I am a React.js and Next.js frontend developer focused on building clean, responsive, and scalable web applications. After restarting my career, I have built multiple real-world projects and continuously improved my skills through hands-on development.
                    </p>
                    <motion.ul className='grid grid-cols-1 sm:grid-cols-3 gap-6
                max-w-2xl'
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 1 }}


                    >
                        {infoList.map(({ icon, iconDark, title, description }, index) => (
                            <motion.li className='border-[0.5px] border-gray-400
                        rounded-xl p-6 cursor-pointer hover:bg-lightHover
                        hover:-translate-y-1 duration-500 hover:shadow-black dark:border-white 
                        dark:hover:shadow-white dark:hover:bg-darkHover/50'

                                whileHover={{ scale: 1.05 }}
                                key={index}>
                                <Image src={isDarkMode ? iconDark : icon} alt={title} className='w-7 mt-3' />
                                <h3 className='my-4 font-semibold text-gray-700 dark:text-white'>{title}</h3>
                                <p className='text-gray-600 text-sm dark:text-white/80'>{description}</p>

                            </motion.li>
                        ))}

                    </motion.ul>
                    <motion.h4 className='my-6 text-gray-700 font-Ovo dark:text-white/80'
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 1.3 }}

                    >Tools I used</motion.h4>
                    <motion.ul className='flex items-center gap-3 sm:gap-5'
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 1.5, delay: 0.6 }}

                    >
                        {toolsData.map((tool, index) => (
                            <motion.li className='flex items-center justify-center w-12 aspect-square
                        border border-gray-400 rounded-lg cursor-pointer hover:-translate-y-1 duration-500 '

                                whileHover={{ scale: 1.1 }}
                                key={index}>
                                <Image src={tool} alt='Tool' className='w-5 sm:w-7' />
                            </motion.li>
                        ))}
                    </motion.ul>

                </motion.div>
            </motion.div>
        </motion.div>
    )
}

export default About