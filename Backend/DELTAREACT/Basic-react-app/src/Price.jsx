export default function Price({ oldPrice, newPrice }) {
    let oldStyles = {
        textDecoration: 'line-through',
        color: 'gray'
    };
    let newStyles = {
        color: 'red',
        fontWeight: 'bold'
    };
    return(
        <>
             <span style={oldStyles}>{oldPrice}</span>
             &nbsp;&nbsp;
             <span style={newStyles}>{newPrice.toFixed(2)}</span>
        </>
    )
}