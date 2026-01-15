import React from 'react'
import Title from './Title'
import { teamData } from '../assets/assets'
import { motion } from 'framer-motion'

const Teams = () => {
    return (

        <motion.div 
        initial='hidden'
        whileInView='visible'
        viewport={{ once: true }}
        
        id='teams' className='flex flex-col items-center px-4 sm:px-12 lg:px-24 xl:px-40 gap-7 pt-30 text-gray-700 dark:text-white'>

            <Title title='Meet the Team' description='A passionate team of professionals who are dedicated to delivering exceptional results.' />

            <div className='grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5'>
                {
                    teamData.map((teamMember, index) => (
                        <motion.div 
                        
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        
                        key={index} className='flex max-sm:flex-col items-center gap-5 p-4 rounded-xl border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-900 shadow-xl shadow-gray-100 dark:shadow-white/5 hover:scale-105 transition-all duration-400'>
                            <img src={teamMember.image} alt="" className='w-12 h-12 rounded-full' />
                            <div>
                                <h3 className='font-bold text-sm'>{teamMember.name}</h3>
                                <p className='text-xs opacity-60'>{teamMember.position}</p>
                            </div>
                        </motion.div>
                    ))

                }
            </div>

        </motion.div>
    )
}

export default Teams