import NavBar from "./NavBar";
import BurgerMenu from "./BurgerMenu";
import { Toaster } from 'react-hot-toast';

const Header = () => {
    return (
        <header className="container min-h-20 flex items-center justify-start sm:justify-center lg:justify-between gap-5 py-3 text-black dark:text-white font-mono">
            <div className="bg-logo bg-cover bg-no-repeat bg-center w-14 h-14"></div>
            <p className="hidden sm:block text-4xl">EzLang</p>
            <NavBar />
            <BurgerMenu />
            <Toaster />
        </header >
    )
}

export default Header;