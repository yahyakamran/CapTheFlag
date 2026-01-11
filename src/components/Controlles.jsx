import Block from "./Block"

    const Controlles = ({setHead, head, arr}) => {

    const handleIncClick = () => {
        if(head < arr.length - 1){
            setHead(head+1);
        }
    }

    const handleDecClick = () => {
        if(head > 0){
            setHead(head-1);
        }
    }

    return (
        <div className="flex-center m-10 gap-10">
            <button onClick={handleDecClick} className="btn-none">
            <Block num={"<"}/>
            </button>
            <button onClick={handleIncClick} className="btn-none">
            <Block num={">"}/>
            </button>
        </div>
    )
}

export default Controlles;
