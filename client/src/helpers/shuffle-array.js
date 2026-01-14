export const shuffleArray = (arr) => {
    if (arr) {
        return arr.join("").split("").sort(() => Math.random() - 0.5);
    } else {
        return [];
    }
}