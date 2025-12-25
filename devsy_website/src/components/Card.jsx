import CustomButton from "./CustomButton.jsx";

function Card() {

    const cardList = [
        {
            heading: "Independency",
            paragraph: "Explore the creativity of independent designers from around the globe."
        },
        {
            heading: "Uniquity",
            paragraph: "Discover the charm of unique pieces that stand out effortlessly."
        },
        {
            heading: "Quality",
            paragraph: "Experience unparalleled craftsmanship and attention to detail."
        },
        {
            heading: "Sustainability",
            paragraph: "Embrace eco-conscious fashion choices without compromising to style."
        },
    ];

    let cardItems = cardList.map(function (card) {

        return (
            <div className="card" key={card.heading}>
                <h3>{card.heading}</h3>
                <p>{card.paragraph}</p>
                <CustomButton icon="right" text="learn more" />
            </div>
        )
    })

    return (
        <div className="card-section">{cardItems}</div>
    )
}

export default Card;