import { useRef } from 'react'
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
    const roadmapRef = useRef(null);

    const isDragging = useRef(false);
    const startX = useRef(0);
    const scrollLeft = useRef(0);

    const handlePointerDown = (e) => {
        if (!roadmapRef.current) return;

        isDragging.current = true;

        startX.current = e.clientX;

        scrollLeft.current = roadmapRef.current.scrollLeft;
    };

    const handlePointerMove = (e) => {
        if (!isDragging.current || !roadmapRef.current) return;

        const distance = e.clientX - startX.current;

        roadmapRef.current.scrollLeft = scrollLeft.current - distance;
    };

    const handlePointerUp = () => {
        isDragging.current = false;
    };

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
                    <div ref={roadmapRef}
                        onPointerDown={handlePointerDown}
                        onPointerMove={handlePointerMove}
                        onPointerUp={handlePointerUp}
                        onPointerLeave={handlePointerUp}
                        onPointerCancel={handlePointerUp}
                        className={`${styles.roadmapCardsWrapper}`}>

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
