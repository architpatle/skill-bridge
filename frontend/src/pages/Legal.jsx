import React from 'react'
import Hero from '../components/sections/Hero/Hero'
import heroData from '../data/heroData'
import legalData from '../data/legalData'
import LegalSection from '../components/legal/LegalSection'
import { useParams } from 'react-router-dom'

const Legal = () => {
    const { type } = useParams();

    const data = legalData[type];


    return (
        <>
            <Hero data={data.hero} />
            <LegalSection sections={data.sections} />
        </>
    )
}

export default Legal
