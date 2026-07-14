const TitleHeader = ({ title, sub }) => {
    return (
        <div className="flex flex-col items-center gap-3 text-center">
            <span className="cloud-badge">{sub}</span>
            <h2 className="section-title max-w-4xl">{title}</h2>
        </div>
    )
}

export default TitleHeader