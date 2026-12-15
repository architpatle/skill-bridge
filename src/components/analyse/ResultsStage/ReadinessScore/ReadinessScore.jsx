import React from 'react'

import styles from './ReadinessScore.module.css';
import SkillMatchCard from './SkillMatchCard/SkillMatchCard';
import DonutChart from '../../../charts/DonutChart/DonutChart';

const skillMatch = [
    {
        id: '1',
        value: '12',
        cardHeading: 'Matched',
        color: 'success'
    },
    {
        id: '2',
        value: '4',
        cardHeading: 'Needs Improvement',
        color: 'warning'
    },
    {
        id: '3',
        value: '3',
        cardHeading: 'Missing',
        color: 'error'
    }
]

const ReadinessScore = () => {
    return (
        <div className={`${styles.sectionWrapper} `}>

            <h2>Readiness Score</h2>

            <div className={`${styles.readinessScoreWrapper} `}>

                {/* Circular Progress Bar */}
                <div className={`${styles.progressBar} `}>
                    <div className={`${styles.donutChartWrapper} `}>
                        <DonutChart />
                        
                    </div>
                    <p>Excellent Match</p>

                </div>

                {/* Profile + Skill match */}
                <div className={`${styles.profileSkillMatch}`}>

                    <div className={`${styles.profile}`}>

                        <span>Archit Patle</span>
                        <p>Software Developer</p>

                    </div>

                    <div className={`${styles.skillMatch}`}>

                        {skillMatch.map((skills) => (
                            <SkillMatchCard key={skills.id} color={skills.color} value={skills.value} cardHeading={skills.cardHeading} />

                        ))}
                    </div>

                </div>

            </div>

        </div>
    )
}

export default ReadinessScore
