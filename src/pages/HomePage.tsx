import { About } from '@/features/home/sections/About'
import { Contact } from '@/features/home/sections/Contact'
import { Experience } from '@/features/home/sections/Experience'
import { Hero } from '@/features/home/sections/Hero'
import { Methodology } from '@/features/home/sections/Methodology'
import { NextSteps } from '@/features/home/sections/NextSteps'
import { Services } from '@/features/home/sections/Services'
import { Team } from '@/features/home/sections/Team'
import { WhyUs } from '@/features/home/sections/WhyUs'

export function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Methodology />
      <WhyUs />
      <Experience />
      <Team />
      <NextSteps />
      <Contact />
    </>
  )
}
