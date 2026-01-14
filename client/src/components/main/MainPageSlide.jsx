import { useTranslation } from "react-i18next";
import { mainSliderImages } from "../../utils/constants";

const MainPageSlide = ({ currentSlide }) => {
    const { t } = useTranslation();

    return (
        <div className="w-full flex flex-col lg:flex-row items-center gap-5">
            <div className={`${mainSliderImages[currentSlide]} bg-cover bg-no-repeat bg-center w-full lg:w-1/2 min-h-48 sm:min-h-80 lg:min-h-96 m-2 duration-500`}></div>
            <div className="w-full lg:w-1/2 flex flex-col gap-8 m-2 p-4">
                <h1 className="min-h-32 min-[425px]:min-h-20 lg:min-h-24 text-center text-4xl lg:text-5xl font-mono text-black dark:text-blue-300">{t(`main.titles.${[currentSlide]}`)}</h1>
                <p className="min-h-52 min-[425px]:min-h-40 sm:min-h-24 text-2xl text-gray-700 dark:text-blue-100">{t(`main.subtitles.${[currentSlide]}`)}</p>
            </div>
        </div>
    )
}

export default MainPageSlide;