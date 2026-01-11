const Block = ({num, hide}) => {
    return (
        <>
        {
            hide ? (
                <div className="boder-2 boder-white pad-5 round-10 w50 h50 flex-center f-bold blur-4">
                    {num}
                </div>
            ):(
                <div className="boder-2 boder-white pad-5 round-10 w50 h50 flex-center f-bold">
                    {num}
                </div>

            )
        }
        </>
    )
}

export default Block;
