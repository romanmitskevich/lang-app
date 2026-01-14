const letterWidthDesktop = 48;
const letterWidthMobile = 32;
const paddingsDesktop = 72;
const paddingsMobile = 56;

export const getMaxWordLength = () => {
    const windowWidth = window.innerWidth;

    if (windowWidth >= 640) {
        return Math.trunc((windowWidth - paddingsDesktop) / letterWidthDesktop);
    } else {
        return Math.trunc((windowWidth - paddingsMobile) / letterWidthMobile);
    }
}