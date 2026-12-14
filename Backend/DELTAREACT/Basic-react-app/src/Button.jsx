function printHello() {
    console.log("Hello dear");
}

function printBye() {
    console.log("Bye dear");
}

function printHover() {
    console.log("You hovered over the paragraph!");
}

export default function Button(){
    return(
        <>
        <button onClick={printHello}>Click Me!</button>  &nbsp;&nbsp;
        <button onDoubleClick={printBye}>Say Bye</button>
        <p onMouseOver={printHover}>Click me to see Magic! I am a paragraph! for showing the hover effect</p>
        </>
        
    );
}