import React from 'react'

import styles from './ReadinessScore.module.css';
import SkillMatchCard from './SkillMatchCard/SkillMatchCard';

const skillMatch = [
    {
        id:'1',
        value:'12',
        cardHeading: 'Matched',
        color: 'success'
    },
    {
        id:'2',
        value:'4',
        cardHeading: 'Needs Improvement',
        color: 'warning'
    },
    {
        id:'3',
        value:'3',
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

                    Circular Progress Bar with num in center
                    <p>Overall match "Good/Perfect/Poor"</p>

                </div>

                {/* Profile + Skill match */}
                <div className={`${styles.profileSkillMatch}`}>

                    <div className={`${styles.profile}`}>

                        <span>Person Name</span>
                        <p>Job Role/ Job Profile</p>

                    </div>

                    <div className={`${styles.skillMatch}`}>
                        
                        {skillMatch.map((skills)=> (
                        <SkillMatchCard key={skills.id} color={skills.color} value={skills.value} cardHeading={skills.cardHeading} />
                            
                        ))}
                    </div>

                </div>

            </div>

        </div>
    )
}

export default ReadinessScore
