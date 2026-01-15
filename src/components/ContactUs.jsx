import React from 'react'
import Title from './Title'
import assets from '../assets/assets'
import toast from 'react-hot-toast'
import { motion } from 'framer-motion'

const ContactUs = () => {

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
                toast.success('Thank You For Your Submission!')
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
            initial='hidden'
            whileInView='visible'
            transition={{ staggerChildren: 0.2 }}
            viewport={{ once: true }}

            id="contact-us"
            className="flex flex-col items-center px-4 sm:px-12 lg:px-24 xl:px-40 gap-7 pt-30 text-gray-700 dark:text-white"
        >
            <Title
                title="Reach out to us"
                description="Get in touch with us to learn more about our services and how we can help you."
            />

            <motion.form

                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                viewport={{ once: true }}

                onSubmit={onSubmit}
                className="grid sm:grid-cols-2 gap-3 sm:gap-5 max-w-2xl w-full"
            >

                <div>
                    <p className="mb-2 text-sm font-medium">Your Name</p>
                    <div className="flex pl-3 rounded-lg border border-gray-300 dark:border-gray-600">
                        <img src={assets.person_icon} alt="" />
                        <input
                            type="text"
                            name="name"
                            placeholder="Enter your name"
                            required
                            className="
                                w-full p-3 text-sm outline-none bg-transparent
                                text-gray-700 dark:text-white
                                placeholder-gray-400 dark:placeholder-gray-500
                                focus:text-gray-700 dark:focus:text-white
                            "
                        />
                    </div>
                </div>

                <div>
                    <p className="mb-2 text-sm font-medium">Your Email id</p>
                    <div className="flex pl-3 rounded-lg border border-gray-300 dark:border-gray-600">
                        <img src={assets.email_icon} alt="" />
                        <input
                            type="email"
                            name="email"
                            placeholder="Enter your email id"
                            required
                            className="
                                w-full p-3 text-sm outline-none bg-transparent
                                text-gray-700 dark:text-white
                                placeholder-gray-400 dark:placeholder-gray-500
                                focus:text-gray-700 dark:focus:text-white
                            "
                        />
                    </div>
                </div>

                <div className="sm:col-span-2">
                    <p className="mb-2 text-sm font-medium">Your Message</p>
                    <textarea
                        rows={8}
                        name="message"
                        placeholder="Enter your message"
                        required
                        className="
                            w-full p-3 text-sm outline-none rounded-lg
                            border border-gray-300 dark:border-gray-600
                            text-gray-700 dark:text-white
                            placeholder-gray-400 dark:placeholder-gray-500
                            focus:text-gray-700 dark:focus:text-white
                        "
                    />
                </div>
                <button
                    type="submit"
                    className="
                        w-max flex gap-2 items-center
                        bg-primary text-white text-sm
                        px-10 py-3 rounded-full cursor-pointer
                        transition-transform duration-300 ease-out
                        transform-gpu will-change-transform
                        hover:scale-105
                    "
                >
                    Submit
                    <img src={assets.arrow_icon} alt="" className="w-4" />
                </button>

            </motion.form>
        </motion.div>
    )
}

export default ContactUs
