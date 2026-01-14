import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { useUserActivatedSelector } from "../../../store/selectors/authorizationSelector";
import { gamesSlice } from "../../../store/slices/gamesSlice";
import TransparentButton from "../../TransparentButton";

const DifficultyButtonsContainer = () => {
    const { t } = useTranslation();
    const difficulties = t('difficulties', { returnObjects: true });

    const dispatch = useDispatch();
    const isActivated = useSelector(useUserActivatedSelector);

    const { setCurrentDifficulty } = gamesSlice.actions;

    const onClickDifficulty = (e) => {
        dispatch(setCurrentDifficulty({ currentDifficulty: Number(e.target.value) }));
    };

    const getDisabledButtons = (button) => {
        return ((button === difficulties[1] || button === difficulties[2]) && !isActivated);
    }

    return (
        <div className="flex flex-wrap items-center justify-center gap-10">
            {
                difficulties.map((button, index) => {
                    return <TransparentButton key={button} onClick={onClickDifficulty} value={index + 1} content={button} view={"difficulty"} disabledButton={getDisabledButtons(button)} />
                })
            }
        </div>
    )
}

export default DifficultyButtonsContainer;