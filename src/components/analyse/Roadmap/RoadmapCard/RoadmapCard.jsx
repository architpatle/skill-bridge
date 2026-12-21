import React from 'react'
import styles from './RoadmapCard.module.css'
import { RiCheckboxBlankCircleLine } from 'react-icons/ri';

const RoadmapCard = ({ icon: Icon, number, moduleName, skills }) => {
    return (
        <div className={`${styles.roadmapCard}`}>
            <div className={`${styles.hangerOuter}`}>
                <div className={`${styles.hangerInner}`}>

                </div>

                <div className={`${styles.hangerLine}`}>

                </div>
                

            </div>

            <div className={`${styles.roadmapCardInner}`}>

                <div className={`${styles.topArea}`}>

                    <div className="iconWrap">
                        {Icon && <Icon className="icon" />}
                    </div>

                    <div className={`${styles.headingWrapper}`}>
                        <span>Module {number}</span>
                        <h3>{moduleName}</h3>
                    </div>

                </div>

                <div className={`${styles.bottomArea}`}>
                    <ul>
                        {skills.map((skill) => (
                            <li> <RiCheckboxBlankCircleLine fontSize={20} /> {skill}</li>
                        ))}
                    </ul>
                </div>
            </div>

        </div>
    )
}

export default RoadmapCard
