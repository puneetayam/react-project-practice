function LeftNav() {
    return (<div className="nav-logo">DVSY</div>);
}

function RightNav() {

    const itemList = [
        {
            name: 'Designers',
            type: 'hyperlink',
            url: "#",
        },
        {
            name: 'Events',
            type: 'hyperlink',
            url: "#",
        },
        {
            name: 'Blog',
            type: 'hyperlink',
            url: "#",
        },
        {
            name: 'Card',
            type: 'hyperlink',
            url: "#",
        },
        {
            name: 'Get In Touch',
            type: 'button',
            url: "#",
            onClick: function () { console.log("Get in Touch clicked...") },
        }
    ];

    const navItems = itemList.map((item, idx) => {

        return (
            item.type === 'button' ?
                <button key={idx} onClick={item.onClick} className="item-btn">{item.name}</button>
                : <div key={idx} className="item">{item.name}</div>)
    });

    return <div className="nav-items">{navItems}</div>;
}

function Nav() {

    return (
        <nav>
            <LeftNav />
            <RightNav />
        </nav>
    )
}

export default Nav;