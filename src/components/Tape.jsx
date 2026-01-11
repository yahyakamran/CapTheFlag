import Block from "./Block.jsx";

const List = ({arr, head}) => {
    const list = arr.map((val, index) => <Block key={index} num={val} hide={!(head === index)}/>)
    return list;
}

const Tape = ({arr, head}) => {
    return(
        <div className="flex-center gap-10">
            <List arr={arr} head={head}/>
        </div>
    )
}

export default Tape;
