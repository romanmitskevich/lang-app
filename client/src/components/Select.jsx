import { useState } from "react";
import { activeTransparentButton, blueButton, transition, transparentButton } from "../utils/tailwind_classes";

const Select = ({ header, list, onSort, current, view }) => {
    const [currentHeader, setCurrentHeader] = useState();
    const [isOpen, setIsOpen] = useState(false);

    const onChoose = (e) => {
        setCurrentHeader(e.target.textContent);
        onSort(e);
        setIsOpen(false);
    }

    const onToggle = () => {
        setIsOpen(!isOpen);
    }

    if (current === 0 && currentHeader) setCurrentHeader();

    const currentOption = current > 0 ? activeTransparentButton : transparentButton;
    const wrapperView = view === 0 ? "min-w-56" : "w-4/5";
    const selectView = view === 0 ? `w-full h-10 ${currentOption}` : `w-full h-9 ${blueButton} dark:hover:text-black`;
    const listItemView = "text-white hover:text-black dark:text-black dark:hover:text-white";

    return (
        <div className={`relative ${wrapperView}`}>
            <div className={`pl-3 pr-10 ${selectView} ${transition} cursor-pointer leading-9 after:content-['🢗'] after:absolute after:top-3 after:right-4 after:h-4 after:text-2xl`} onClick={onToggle}>{currentHeader || header}</div>
            {isOpen &&
                <ul className={`absolute z-10 w-full px-3 border border-gray-700 dark:border-blue-400 bg-gray-600 dark:bg-blue-300 text-xl`}>
                    <li onClick={onChoose} value={0} className={`w-full min-h-8 ${listItemView} ${transition} cursor-pointer`}>{header}</li>
                    {
                        list?.map((item, index) => {
                            return <li key={item} onClick={onChoose} value={index + 1} className={`w-full min-h-8 ${listItemView} ${transition} cursor-pointer`}>{item}</li>
                        })
                    }
                </ul>
            }
        </div>
    )
}

export default Select;