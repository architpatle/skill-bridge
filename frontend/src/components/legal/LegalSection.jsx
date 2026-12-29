import Eyebrow from "../ui/Eyebrow/Eyebrow"
import styles from "./LegalSection.module.css"

const LegalSection = ({ sections }) => {
    return (
        <section className={`${styles.legalSection} section-sm `}>
            <div className={`${styles.contentWrapper} container `}>
                {
                    sections.map((section, index) => (
                        <div className={`${styles.section} `} key={index}>
                            <Eyebrow eyebrowSub={section.eyebrowSub} eyebrowMain={section.eyebrowMain} />
                            <p>{section.description}</p>
                        </div>
                    ))
                }
            </div>
        </section >

    )
}

export default LegalSection
