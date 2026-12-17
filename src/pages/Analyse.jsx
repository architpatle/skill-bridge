import React from 'react'

import Hero from '../components/sections/Hero/Hero'
import Analysis from '../components/analyse/Analysis/Analysis'

import heroData from '../data/heroData'
import Roadmap from '../components/analyse/Roadmap/Roadmap'

const Analyse = () => {
    return (
        <>
            <Hero data={heroData.analyse} />
            <Analysis />
            <Roadmap />
        </>
    )
}

export default Analyse
