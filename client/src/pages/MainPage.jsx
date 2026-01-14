import MainPageCard from "../components/main/MainPageCard";
import { container, title2 } from "../utils/tailwind_classes.js";
import MainPageSlider from "../components/main/MainPageSlider";
import { useTranslation } from "react-i18next";

const MainPage = () => {
    const { t } = useTranslation();
    const mainTitles = t('main.functionality.cards.titles', { returnObjects: true });
    const mainContent = t('main.functionality.cards.content', { returnObjects: true });

    return (
        <div className={`${container} min-h-screen gap-16 mb-20`}>
            <MainPageSlider />

            <div className="flex flex-col items-center gap-16 p-10 border-2 border-gray-400 dark:border-blue-200/50 rounded-xl">
                <h2 className={`${title2} text-center text-black dark:text-blue-200`}>{t(`main.functionality.title`)}</h2>
                <div className="w-full flex items-center justify-center flex-wrap gap-8">
                    {
                        mainTitles.map((mainTitle, index) => {
                            return <MainPageCard key={mainTitle} title={mainTitle} content={mainContent[index]} index={index} />;
                        })
                    }
                </div>
            </div>
        </div >
    )
}

export default MainPage;