import { useState } from 'react'
import Head from 'next/head'
import Header from '@/components/Header'
import HeroSection from '@/components/HeroSection'
import PropertySearch from '@/components/PropertySearch'
import FeaturedCommunities from '@/components/FeaturedCommunities'
import LatestLaunches from '@/components/LatestLaunches'
import DigitalExperience from '@/components/DigitalExperience'
import Footer from '@/components/Footer'

export default function Home() {
  const [isLoading, setIsLoading] = useState(false)

  return (
    <>
      <Head>
        <title>Emaar Properties - Futuristic Real Estate Experience</title>
        <meta name="description" content="Discover premium properties in Dubai with Emaar Properties. Experience the future of real estate with our innovative communities and luxury developments." />
        <meta name="keywords" content="Emaar, Dubai, Real Estate, Properties, Luxury, Apartments, Villas, Dubai Hills Estate, Downtown Dubai" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="min-h-screen">
        {/* Animated background particles */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-20 w-2 h-2 bg-primary-400 rounded-full animate-float opacity-60" />
          <div className="absolute top-40 right-32 w-1 h-1 bg-secondary-400 rounded-full animate-float opacity-40" style={{ animationDelay: '2s' }} />
          <div className="absolute bottom-32 left-1/4 w-3 h-3 bg-accent-400 rounded-full animate-float opacity-30" style={{ animationDelay: '4s' }} />
          <div className="absolute top-1/2 right-1/4 w-1.5 h-1.5 bg-primary-300 rounded-full animate-float opacity-50" style={{ animationDelay: '1s' }} />
        </div>

        <Header />
        
        <div className="animate-fade-in">
          <HeroSection />
          <PropertySearch />
          <FeaturedCommunities />
          <LatestLaunches />
          <DigitalExperience />
          <Footer />
        </div>
      </main>
    </>
  )
} 