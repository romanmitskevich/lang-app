import uniqueId from "lodash/uniqueId";
import { useSelector } from "react-redux";
import { useLoadingGamesSelector, useMatrixSelector, useStartGameSelector } from "../../../store/selectors/gamesSelector";
import Loader from "../../Loader";

const FindWordsMatrix = () => {
    const startGame = useSelector(useStartGameSelector);
    const isLoading = useSelector(useLoadingGamesSelector);
    const matrix = useSelector(useMatrixSelector);

    const matrixView = startGame ? "sm:aspect-square flex flex-wrap items-center justify-center content-center gap-3 text-2xl font-mono text-black dark:text-white" : "hidden";

    return (
        <div style={{ maxWidth: `${(Math.ceil(Math.sqrt(matrix.length)) * 44)}px` }} className={matrixView}>
            {isLoading ? <Loader position={"w-full"} /> :
                matrix?.map(letter => {
                    return <p key={uniqueId("matrix_")} className="w-8 h-8 text-center">{letter}</p>
                })
            }
        </div>
    )
}

export default FindWordsMatrix;