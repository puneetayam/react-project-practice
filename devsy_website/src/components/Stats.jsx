
function getStatsCard() {

    const statList = [
        {
            name: "Designers",
            data: "150+",
        },
        {
            name: "Clients",
            data: "500+",
        },
        {
            name: "Masterpieces",
            data: "20K+",
        },
        {
            name: "Events",
            data: "50+",
        },
    ];

    const allStat = statList.map((stat) => {

        return (
            <div className="stat-card" key={stat.name}>
                <h3>{stat.name}</h3>
                <h1>{stat.data}</h1>
            </div>
        );
    })
    return allStat;
}

function Stats() {

    return (

        <div className="stats-section">{getStatsCard()}</div>
    )
}

export default Stats;