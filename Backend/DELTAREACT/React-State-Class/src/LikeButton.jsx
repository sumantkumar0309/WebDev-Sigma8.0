import {useState} from 'react'
export default function LikeButton() {
    let [isLiked, setIsLiked] = useState(false);
    let [clicks, setClicks] = useState(0);

    let toggleLike = () => {
        setIsLiked(!isLiked);
        setClicks(clicks + 1);
    };

    let likeStyle = {
        color: isLiked ? 'red' : 'White',
        fontSize: '24px',
        cursor: 'pointer'
    };

    return (
        <div>
            {/* <span style={likeStyle} onClick={toggleLike}>
                {isLiked ? '❤️' : '🤍'} Like
            </span> */}
            <p>Clicks: {clicks}</p>
            <p onClick={toggleLike}>  
                {isLiked ?( 
                <i className="fa-solid fa-heart" style={likeStyle}></i>
            ) :  (
                <i className="fa-regular fa-heart" style={likeStyle}></i>
            )}  
            </p>
        </div>  
    )
}