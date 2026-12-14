import React from 'react'

import styles from './SkillMatchCard.module.css';

const SkillMatchCard = ({ value, cardHeading, color }) => {
    return (
        <div className={`${styles.skillMatchCard}`}>
            <p className={`${styles.value} ${styles[color]}`}>
                {value}
            </p>

            <p className={`${styles.cardHeading}`}>
                {cardHeading}
            </p>
        </div>
    )
}

export default SkillMatchCard
