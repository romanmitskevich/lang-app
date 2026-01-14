import uniqueId from "lodash/uniqueId";
import FillwordButton from "./FillwordButton";
import { useState } from "react";
import { useEndGameSelector, useMatrixSelector, useStartGameSelector } from "../../../store/selectors/gamesSelector";
import { useSelector } from "react-redux";

const Fillword = () => {
    const startGame = useSelector(useStartGameSelector);
    const endGame = useSelector(useEndGameSelector);
    const matrix = useSelector(useMatrixSelector);

    const [indexes, setIndexes] = useState([]);

    if (indexes.length > 0 && endGame) {
        setIndexes([]);
    }

    const fillwordView = startGame ? `lg:aspect-square flex flex-wrap items-center justify-between gap-2 p-2 sm:gap-4 sm:p-4 border-2 border-black dark:border-blue-300 rounded-2xl bg-indigo-900/20` : "hidden";

    return (
        <div style={{ maxWidth: `${(Math.sqrt(matrix.length) * 48) + 32}px` }} className={fillwordView}>
            {
                matrix?.map((letter, index) => {
                    return <FillwordButton key={uniqueId("fillword_")} content={letter} index={index} matrix={matrix} indexes={indexes} setIndexes={setIndexes} view={indexes.includes(index)} />
                })
            }
        </div >
    )
}

export default Fillword;