import React from 'react'
import styles from './Roadmap.module.css';

import Eyebrow from '../../ui/Eyebrow/Eyebrow';
import RoadmapCard from './RoadmapCard/RoadmapCard';

import { RiLayout2Line, RiServerLine, RiDatabase2Line } from 'react-icons/ri';

const roadmapData = [
    {
        id: 1,
        icon: RiLayout2Line,
        moduleName: "Frontend",
        skills: ["ReactJs", "Tailwind CSS", "NextJs"]
    },
    {
        id: 2,
        icon: RiServerLine,
        moduleName: "Backend",
        skills: ["NodeJs", "ExpressJs", "Python", "Springboot"]
    },
    {
        id: 3,
        icon: RiDatabase2Line,
        moduleName: "Database",
        skills: ["SQL", "MongoDB", "Supabase"]
    },
    {
        id: 4,
        icon: RiDatabase2Line,
        moduleName: "AI",
        skills: ["Context Engineering", "RAG", "MCP", "Tokenization"]
    },
    {
        id: 4,
        icon: RiDatabase2Line,
        moduleName: "AI",
        skills: ["Context Engineering", "RAG", "MCP", "Tokenization"]
    },
    {
        id: 4,
        icon: RiDatabase2Line,
        moduleName: "AI",
        skills: ["Context Engineering", "RAG", "MCP", "Tokenization"]
    },

]

const Roadmap = () => {
    return (
        <section className={`${styles.roadmap} section-sm `}>
            <div className={`${styles.contentWrapper} container `}>

                <div className={`${styles.headingWrapper}`}>

                    <Eyebrow eyebrowSub="From" eyebrowMain=" Gaps To Growth" />

                    <h2 className={`${styles.headingExtra}  heading`} >Turn your skill gaps into a clear learning path</h2>

                </div>

                <div className={`${styles.roadmapWrapper}`}>
                    <div className={`${styles.connectingLine}`}>
                    </div>
                    <div className={`${styles.roadmapCardsWrapper}`}>

                        {roadmapData.map((data) => (
                            <RoadmapCard key={data.id} icon={data.icon} number={data.id} moduleName={data.moduleName} skills={data.skills} />
                        ))}
                    </div>

                </div>



            </div>
        </section>
    )
}

export default Roadmap
