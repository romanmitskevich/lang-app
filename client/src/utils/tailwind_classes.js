export const container = "container flex flex-col items-center";
export const title2 = "text-4xl font-medium font-mono";

export const loginInput = "max-w-[408px] w-full h-8 p-1 border rounded border-gray-300 focus:outline-0 focus:border-blue-500 focus:shadow-md focus:shadow-blue-200 hover:border-blue-500";

export const passwordDiv = "relative max-w-[408px] w-full h-8 flex items-center justify-between border rounded border-gray-300";
export const passwordInput = "w-11/12 h-full p-1 border rounded border-transparent focus:outline-0 focus:border-blue-500 focus:shadow-md focus:shadow-blue-200 hover:border-blue-500";
export const showPassword = "absolute right-0 w-1/12 h-7 bg-contain bg-no-repeat bg-center hover:contrast-50 transition-all duration-200";

export const loginButton = "max-w-48 w-full h-9 rounded bg-blue-600 text-white hover:bg-blue-500";
export const validationError = "absolute px-6 text-red-500 text-sm";

const disabledStyle = "disabled:border-gray-400 disabled:bg-transparent disabled:text-gray-400 disabled:pointer-events-none dark:disabled:border-gray-400 dark:disabled:bg-transparent dark:disabled:text-gray-400 dark:disabled:pointer-events-none";

export const orangeButton = `bg-orange-100 dark:bg-orange-200 hover:bg-transparent dark:hover:bg-transparent border-2 border-black dark:border-blue-700 dark:hover:border-orange-200 rounded-md text-xl font-mono font-medium text-black dark:text-black dark:hover:text-orange-200 ${disabledStyle}`;

export const transparentButton = `bg-transparent hover:bg-gray-600 dark:hover:bg-blue-300 border-2 border-gray-600 dark:border-blue-300 rounded-md text-xl font-mono font-medium text-gray-600 dark:text-blue-300 hover:text-white dark:hover:text-black ${disabledStyle}`;
export const activeTransparentButton = "bg-gray-600 dark:bg-blue-300 border-2 border-gray-600 dark:border-blue-300 rounded-md text-xl font-mono font-medium text-white dark:text-black hover:bg-gray-500 dark:hover:bg-blue-200";

export const blueButton = `bg-gray-400 dark:bg-blue-300 hover:bg-transparent dark:hover:bg-transparent border-2 border-gray-600 dark:border-blue-400 rounded-md text-xl font-mono font-medium text-black dark:text-black ${disabledStyle}`;

export const paginationButton = `w-12 h-12 bg-gray-400 dark:bg-orange-200 hover:bg-transparent dark:hover:bg-transparent border-2 border-gray-800 dark:border-blue-700 hover:border-gray-600 dark:hover:border-orange-200 rounded-3xl text-2xl font-mono font-medium hover:text-gray-600 dark:hover:text-orange-200 ${disabledStyle}`;

export const transition = "transition-all duration-400";

export const gamesUserInput = "border-2 border-gray-700 dark:border-blue-700 rounded focus:outline-0 focus:border-gray-400 dark:focus:border-blue-400 focus:shadow-md focus:shadow-gray-500 dark:focus:shadow-white hover:border-gray-400 dark:hover:border-blue-400 disabled:border-0 text-black";

export const navLinkStyle = ({ isActive }) => `${isActive ? "text-blue-500 dark:text-orange-300" : ""} hover:text-blue-400 dark:hover:text-orange-200 ${transition}`;
export const burgerStyle = "block h-0.5 bg-gray-600 dark:bg-blue-300 animate-pulse";

export const getBanIconStyle = (value, adminActions) => {
    switch (value) {
        case adminActions[2]: return "w-10 h-10 bg-unban bg-contain bg-no-repeat bg-center md:hidden";
        case adminActions[3]: return "w-10 h-10 bg-ban bg-contain bg-no-repeat bg-center md:hidden";
        default: return "";
    }
}

export const getRatingStyle = (index) => {
    switch (index) {
        case "№": return "text-3xl lg:text-4xl text-center text-black dark:text-orange-200";
        case 1: return "text-2xl lg:text-3xl text-center text-blue-900 dark:text-blue-500";
        case 2: return "text-xl lg:text-2xl text-center text-blue-700 dark:text-blue-300";
        case 3: return "text-lg lg:text-xl text-center text-blue-600 dark:text-blue-200";
        default: return "text-base lg:text-lg text-center text-gray-700 dark:text-white";
    }
}