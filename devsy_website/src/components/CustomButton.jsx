function CustomButton(props) {

    let btnIcon = props.icon === "down" ?
        <i className="ri-arrow-down-long-line"></i> : <i className="ri-arrow-right-up-long-line"></i>;

    return (
        <button className="btn" id={props.id}>
            <div className="btn-circle">{btnIcon}</div>
            <h2>{props.text}</h2>
        </button>

    )
}

export default CustomButton;