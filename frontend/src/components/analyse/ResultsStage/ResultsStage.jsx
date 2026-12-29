import React from 'react'

import styles from './ResultsStage.module.css'

import Eyebrow from '../../ui/Eyebrow/Eyebrow.jsx'
import ReadinessScore from './ReadinessScore/ReadinessScore.jsx'
import SkillGapAnalysis from './SkillGapAnalysis/SkillGapAnalysis.jsx'
import Button from '../../ui/Button/Button.jsx'

const ResultsStage = () => {
  return (
    <div id='results' className={`${styles.resultsStage}`} >

      <Eyebrow eyebrowSub="Stage 3" eyebrowMain="Your Analysed results" />

      <div className={`${styles.sectionsWrapper} `}>
        <ReadinessScore />
        <SkillGapAnalysis />

        <div className={`${styles.roadMapBtnWrapper} `}>
          <Button value="Generate Roadmap" variant="primary" />
        </div>

      </div>

    </div>


  )
}

export default ResultsStage
