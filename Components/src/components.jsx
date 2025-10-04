export default function Components(props) {
    return (
        <article className="contact-card">
            <img 
                src={props.img}
                alt={`Photo of ${props.name}`}
            />
            { props.name && <h3>{props.name}</h3> }
            <div className="info-group">
                <img 
                    src="/phone.png" 
                    alt="phone icon" 
                />
                { props.contact && <p>{props.contact}</p> }
            </div>
            <div className="info-group">
                <img 
                    src="/mail.png" 
                    alt="mail icon"
                />
               { props.email && <p>{props.email}</p> }
            </div>
        </article>
    )
}