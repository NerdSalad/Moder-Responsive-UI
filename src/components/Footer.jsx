import React from 'react'
import assets from '../assets/assets'
import { toast } from 'react-hot-toast'
import { motion } from 'framer-motion'

const Footer = ({ theme }) => {

    const onSubmit = async (event) => {
        event.preventDefault()

        const formData = new FormData(event.target)
        formData.append('access_key', 'e913a304-3be0-4e6f-8667-30a7b45b05b8')

        try {
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                body: formData,
            })

            const data = await response.json()

            if (data.success) {
                toast.success('Thank you for subscribing!')
                event.target.reset()
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.message)
        }
    }

    return (
        <motion.div 
        
        initial={{ opacity: 0 , y: 50 }}
        whileInView={{ opacity: 1 , y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}       
        
        className="bg-slate-50 dark:bg-gray-900 pt-10 mt-20 sm:mt-40 px-4 sm:px-10 lg:px-24 xl:px-40">

            <div className="flex justify-between lg:items-center max-lg:flex-col gap-10">

                {/* Left section */}
                <motion.div 
                
                initial={{ opacity: 0 , x: -30 }}
                whileInView={{ opacity: 1 , x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
        
                className="space-y-5 text-sm text-gray-700 dark:text-gray-400">

                    <img
                        src={theme === 'dark' ? assets.logo_dark : assets.logo}
                        className="w-32 sm:w-44 cursor-pointer"
                        onClick={() => window.scrollTo(0, 0)}
                        alt=""
                    />

                    <p className="max-w-md">
                        Creating meaningful connections and turning big ideas into interactive digital experiences.
                    </p>

                    <ul className="flex gap-8">
                        <li><a className="hover:text-primary" href="#hero">Home</a></li>
                        <li><a className="hover:text-primary" href="#services">Services</a></li>
                        <li><a className="hover:text-primary" href="#our-work">Our Work</a></li>
                        <li><a className="hover:text-primary" href="#contact-us">Contact Us</a></li>
                    </ul>
                </motion.div>

                {/* Newsletter */}
                <motion.div 
                
                initial={{ opacity: 0 , x: 30 }}
                whileInView={{ opacity: 1 , x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}   
                               
                    className="text-gray-600 dark:text-gray-400 max-w-md">
                    <h3 className="font-semibold">Subscribe to our newsletter</h3>
                    <p className="text-sm mt-2 mb-6">
                        The latest news, articles, and resources, sent to your inbox weekly.
                    </p>

                    <form onSubmit={onSubmit} className="flex gap-2 text-sm">
                        <input
                            type="email"
                            name="email"
                            required
                            placeholder="Enter your email"
                            className="
                                w-full p-3 text-sm outline-none
                                bg-white dark:bg-gray-900
                                text-gray-700 dark:text-white
                                border border-gray-300 dark:border-gray-500
                                rounded
                                placeholder-gray-400 dark:placeholder-gray-500
                            "
                        />

                        <button
                            type="submit"
                            className="
                                bg-primary text-white
                                rounded px-6
                                transition-transform duration-300 ease-out
                                transform-gpu will-change-transform
                                hover:scale-105
                            "
                        >
                            Subscribe
                        </button>
                    </form>
                </motion.div>

            </div>

            <hr className="border-gray-300 dark:border-gray-600 my-6" />

            {/* Bottom */}
            <motion.div    
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true }}       
            
            className="pb-6 text-sm text-gray-500 flex justify-center sm:justify-between gap-4 flex-wrap">
                <p>Copyright © {new Date().getFullYear()} BAMM. All rights reserved.</p>

                <div className="flex items-center gap-4">
                    <img src={assets.facebook_icon} onClick={() => window.open('https://www.facebook.com/', '_blank')} alt="" className='hover:scale-125 transition-transform duration-300 ease-out transform-gpu will-change-transform'/>
                    <img src={assets.twitter_icon} onClick={() => window.open('https://twitter.com/', '_blank')} alt="" className='hover:scale-125 transition-transform duration-300 ease-out transform-gpu will-change-transform'/>
                    <img src={assets.linkedin_icon} onClick={() => window.open('https://www.linkedin.com/', '_blank')} alt="" className='hover:scale-125 transition-transform duration-300 ease-out transform-gpu will-change-transform'/>
                    <img src={assets.instagram_icon} onClick={() => window.open('https://www.instagram.com/', '_blank')} alt="" className='hover:scale-125 transition-transform duration-300 ease-out transform-gpu will-change-transform'/>
                </div>
            </motion.div>
        </motion.div>
    )
}

export default Footer
