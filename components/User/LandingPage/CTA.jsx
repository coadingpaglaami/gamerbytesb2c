'use client'

import { CTABg } from "@/utils/image";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import {motion} from 'framer-motion'


export default function CTA() {
    return (
        <motion.div 
  className="relative py-48 h-fit flex items-center overflow-hidden"
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
  viewport={{ once: true }}
  transition={{ duration: 0.8 }}
>
  {/* Background image */}
  <motion.div
    initial={{ scale: 1.1 }}
    whileInView={{ scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 1.2, ease: "easeOut" }}
    className="absolute z-0 w-full h-full"
  >
    <Image
      className="w-full h-full object-cover"
      src={CTABg}
      alt="Game Bytes Hero Section Background Image"
      fill
      priority
    />
  </motion.div>

  {/* Color overlay */}
  <motion.div
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8 }}
    className="absolute z-1 w-full h-full bg-black/10"
  ></motion.div>

  {/* Content overlay */}
  <motion.div 
    className="relative z-10 text-black w-full mx-auto max-w-[1920px]"
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, delay: 0.2 }}
  >
    <div className="max-w-2xl grid gap-6 px-4">
      <motion.h1 
        className="font-bold leading-tight"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <span className="text-white">GAMING GEAR </span>
        <motion.span 
          className="text-green"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >ADD-ONS</motion.span>
      </motion.h1>
      <motion.p 
        className="text-lg text-white"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.8 }}
      >
        Enjoy up to 60% off across all categories.
      </motion.p>
      <motion.button 
        className="btn flex mt-20 justify-center items-center gap-2 bg-dark-blue text-white px-6 py-3 rounded-lg"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 1 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.98 }}
      >
        Shop now
        <ArrowRight />
      </motion.button>
    </div>
  </motion.div>
</motion.div>
    );
}