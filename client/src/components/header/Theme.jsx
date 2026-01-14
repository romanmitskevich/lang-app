import { useEffect, useState } from "react";

const Theme = () => {
    const [currentTheme, setCurrentTheme] = useState("");

    const onChangeTheme = () => {
        document.documentElement.classList.toggle("dark");
        if (document.documentElement.classList.contains("dark")) {
            localStorage.setItem("theme", "dark");
            setCurrentTheme("bg-sun invert sepia");
        } else {
            localStorage.removeItem("theme");
            setCurrentTheme("bg-moon");
        }
    }

    useEffect(() => {
        if (localStorage.getItem("theme") === "dark") {
            document.documentElement.classList.add("dark");
            setCurrentTheme("bg-sun invert sepia");
        } else {
            document.documentElement.classList.remove("dark");
            setCurrentTheme("bg-moon");
        }
    }, [])

    return (
        <div className="w-8 h-8">
            <button onClick={onChangeTheme} className={`w-8 h-8 ${currentTheme} bg-cover bg-no-repeat bg-center`}></button>
        </div>
    )
}

export default Theme;