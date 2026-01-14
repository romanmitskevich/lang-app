import { useDispatch, useSelector } from "react-redux";
import { useBurgerSelector } from "../../store/selectors/commonSelector";
import { commonSlice } from "../../store/slices/commonSlice";
import { burgerStyle } from "../../utils/tailwind_classes";

const BurgerMenu = () => {
    const dispatch = useDispatch();
    const burgerIsOpen = useSelector(useBurgerSelector);
    const { setBurger } = commonSlice.actions;

    const onClick = () => {
        dispatch(setBurger());
    }

    const secondStickWidth = burgerIsOpen ? "w-4" : "w-8";
    const thirdStickWidth = burgerIsOpen ? "w-2" : "w-8";

    return (
        <div onClick={onClick} className="lg:hidden absolute top-3.5 right-5 z-10 p-4 space-y-2 rounded">
            <span className={`${burgerStyle} w-8`}></span>
            <span className={`${burgerStyle} ${secondStickWidth}`}></span>
            <span className={`${burgerStyle} ${thirdStickWidth}`}></span>
        </div>
    )
}

export default BurgerMenu;