const Loader = ({ position }) => {
    return (
        <div className={`flex items-center justify-center ${position}`}>
            <div className="relative">
                <div className="w-16 h-16 border-gray-300 dark:border-blue-200 border-4 rounded-full"></div>
                <div className="w-16 h-16 border-gray-900 dark:border-blue-700 border-t-4 animate-spin rounded-full absolute left-0 top-0"></div>
            </div>
        </div>
    )
}

export default Loader;