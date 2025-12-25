import CustomButton from "./CustomButton.jsx";

function AdvantageCard({ text, paragraph }) {

    return (
        <div className="item">
            <h3>{text}</h3>
            <div>
                <p>{paragraph}</p>
                <CustomButton text='Explore more' />
            </div>
        </div>

    )
}



function Advantage() {

    const advantageItem = [
        {
            name: "INDEPENDENT DESIGNERS",
            paragraph: "Our platform celebrates the ingenuity of independent designers, offering a diverse range of fashion- forward garments that reflect the creativity and innovation of the artists behind them. Explore curated collections showcasing unique creations by independent designers."
        },
        {
            name: "EXCLUSIVE & UNIQUITY",
            paragraph: "Indulge in curated collections showcasing exclusive, one-of-a-kind pieces,each with its own story and charm. Experience the allure of innovative fashion pieces that radiate sophistication and individuality, curated for those who seek exclusivity."
        },
        {
            name: "HIGH QUALITY",
            paragraph: "Embrace superior craftsmanship with our meticulously curated, enduringly high- quality garments. Discover garments crafted with utmost attention to detail and finest materials, promising longevity and timeless style."
        },
        {
            name: "ECO-FRIENDLY",
            paragraph: "Join our commitment to sustainability with eco-friendly fashion options, stylish yet mindful of our planet. Explore guilt- free shopping with our eco - conscious collections, crafted with planet - friendly materials and ethical practices."
        },
    ]

    return (
        <div className="advantage-section">
            <h1>OUR ADVANTAGES</h1>
            <div className="advantages-item-container">
                <div className="items">
                    <div className="item-image">
                        <img src="/assets/images/item-1.webp" alt="image" />
                    </div>
                    <div className="item-card">
                        <AdvantageCard text={advantageItem[0].name} paragraph={advantageItem[0].paragraph} />
                        <AdvantageCard text={advantageItem[1].name} paragraph={advantageItem[1].paragraph} />
                    </div>
                </div>
                <div className="items item-reverse">
                    <div className="item-image">
                        <img src="/assets/images/item-2.webp" alt="image" />
                    </div>
                    <div className="item-card">
                        <AdvantageCard text={advantageItem[2].name} paragraph={advantageItem[2].paragraph} />
                        <AdvantageCard text={advantageItem[3].name} paragraph={advantageItem[3].paragraph} />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Advantage;


