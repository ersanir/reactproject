import "./App.css";
function Tweet(props) {
    return (
        <div className="tweet">
            <h3>{props.name}</h3>
            <p>{props.content}</p>
            <h3>{props.likes}</h3>
        </div>
    );
}

export default Tweet;