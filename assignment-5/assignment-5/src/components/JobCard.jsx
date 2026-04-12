function JobCard({ job }) {
    return (
        <div className={`card ${job.featured ? "featured" : ""}`}>

            <div className="top">
                <h3>{job.company}</h3>

                {job.new && <span className="badge new">NEW</span>}
                {job.featured && <span className="badge featured">FEATURED</span>}
            </div>

            <h2>{job.position}</h2>

            <p className="info">
                {job.postedAt} • {job.contract} • {job.location}
            </p>

            <div className="skills">
                {[...job.languages, ...job.tools].map((skill, index) => (
                    <span key={index} className="skill">
                        {skill}
                    </span>
                ))}
            </div>
        </div>
    );
}

export default JobCard;