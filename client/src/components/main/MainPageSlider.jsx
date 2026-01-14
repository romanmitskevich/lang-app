import { useEffect, useState } from "react";
import { mainSliderImages } from "../../utils/constants";
import { transition } from "../../utils/tailwind_classes";
import MainPageSlide from "./MainPageSlide";
import { useSelector } from "react-redux";
import { useSiteLangSelector } from "../../store/selectors/authorizationSelector";

const timeouts = [];

const MainPageSlider = () => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const siteLang = useSelector(useSiteLangSelector);

    const onNextSlide = () => {
        timeouts.length = 0;
        if (currentSlide >= mainSliderImages.length - 1) {
            setCurrentSlide(0);
        } else {
            setCurrentSlide(prev => prev + 1);
        }
    }

    const onSetSlide = (e) => {
        clearTimeout(currentTimeout);
        setCurrentSlide(Number(e.target.value));
    }

    const currentTimeout = setTimeout(() => {
        onNextSlide();
    }, 10000)

    timeouts.push(currentTimeout);

    const getCurrentBgColor = (index) => {
        return currentSlide === index ? "bg-gray-600 dark:bg-gray-300" : "bg-gray-400 dark:bg-gray-500";
    }

    const clearTimeouts = () => {
        for (let i = 0; i < timeouts.length - 1; i++) {
            clearTimeout(timeouts[i]);
        }
    }

    useEffect(() => {
        clearTimeouts();
    }, [siteLang])

    return (
        <div className="relative w-full flex items-center justify-center gap-2">
            <MainPageSlide currentSlide={currentSlide} />

            <div className="absolute -bottom-7 min-w-4 min-h-4 flex items-center gap-3">
                {
                    mainSliderImages.map((image, index) => {
                        return <button key={image} onClick={onSetSlide} value={index} className={`w-4 h-4 rounded-full ${getCurrentBgColor(index)} ${transition} hover:bg-gray-600 dark:hover:bg-gray-300`} disabled={index === currentSlide}></button>
                    })
                }
            </div>
        </div>
    )
}

export default MainPageSlider;