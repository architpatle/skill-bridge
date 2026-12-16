import React from 'react'
import styles from './SkillGapAnalysis.module.css';

import {
  RiCheckboxCircleLine,
  RiErrorWarningLine,
  RiCloseCircleLine
} from 'react-icons/ri';

const SkillMatch = [
  {
    status: "matched",
    skills: ["ReactJS", "MongoDB", "NodeJS", "ExpressJS"]
  },
  {
    status: "needsImprovement",
    skills: ["Docker", "DevOps"]
  },
  {
    status: "missing",
    skills: ["GitHub", "Sql", "UI/UX"]
  },
]

const SkillGapAnalysis = () => {
  return (
    <div className={`${styles.sectionWrapper} `}>
      <h2>Skill Gap Analysis</h2>

      <div className={`${styles.skillGapCardsWrapper} `}>
        <div className={`${styles.skillGapCard} ${styles.matchedZone} `}>
          <div className={`${styles.topArea}`}>
            <div className={`${styles.iconWrap}`}>
              <RiCheckboxCircleLine className={`${styles.icon}`} />
            </div>
            <span>Matched</span>
          </div>

          <ul className={`${styles.bottomArea}`}>
            {SkillMatch[0].skills.map((skill) => (
              <li>{skill}</li>
            ))}
          </ul>
        </div>

        <div className={`${styles.skillGapCard} ${styles.needsImprovementZone} `}>
          <div className={`${styles.topArea}`}>
            <div className={`${styles.iconWrap}`}>
              <RiErrorWarningLine className={`${styles.icon}`} />
            </div>
            <span>To Improve</span>
          </div>

          <ul className={`${styles.bottomArea}`}>
            {SkillMatch[1].skills.map((skill) => (
              <li>{skill}</li>
            ))}
          </ul>
        </div>

        <div className={`${styles.skillGapCard} ${styles.missingZone} `}>
          <div className={`${styles.topArea}`}>
            <div className={`${styles.iconWrap}`}>
              <RiCloseCircleLine className={`${styles.icon}`} />
            </div>
            <span>Missing</span>
          </div>

          <ul className={`${styles.bottomArea}`}>
            {SkillMatch[2].skills.map((skill) => (
              <li>{skill}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

export default SkillGapAnalysis
