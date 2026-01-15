import React from 'react'
import Title from './Title'
import assets from '../assets/assets'
import { motion } from 'framer-motion'

const OurWork = () => {

    const workData = [
        {
            title: 'Mobile app marketing',
            description: 'We turn bold ideas into powerful digital solutions that connect, engage, and convert.',
            image: assets.work_mobile_app
        },

        {
            title: 'Dashboard Management',
            description: 'We help you execute your plan and deliver results, and helps you improve your brand.',
            image: assets.work_dashboard_management
        },

        {
            title: 'Fitness and promotion',
            description: 'We help you create a marketing strategy that drives results.',
            image: assets.work_fitness_app
        }
    ]


    return (
        <motion.div 
        initial='hidden'
        whileInView='visible'
        transition={{ staggerChildren: 0.2 }}
        viewport={{ once: true }}

        id='our-work' className='flex flex-col items-center px-4 sm:px-12 lg:px-24 xl:px-40 gap-7 pt-30 text-gray-700 dark:text-white'>

            <Title title='Our Latest Work' description='From strategy to execution, we help you turn your vision into reality that move your business forward.' />

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-5xl">
                {
                    workData.map((work, index) => (
                        <motion.div
                            key={index}
                            className="
                                cursor-pointer
                                transition-transform duration-300 ease-out
                                transform-gpu will-change-transform
                                hover:scale-105
                            "
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                            viewport={{ once: true }}
                        >
                            <img src={work.image} className="w-full rounded-xl" alt="" />
                            <h3 className="mt-3 mb-2 text-lg font-semibold">{work.title}</h3>
                            <p className="text-sm opacity-60 w-5/6">{work.description}</p>
                        </motion.div>
                    ))
                }
            </div>


        </motion.div>
    )
}

export default OurWork