import { validatePassword, validateEmail } from "./validation-functions";

describe("validatePassword", () => {
    test("Equal passwords", () => {
        expect(validatePassword("", { password: "qwe321qwe123", passwordTwo: "qwe321qwe123" })).toBe(true);
    })

    test("NonEqual passwords", () => {
        expect(validatePassword("", { password: "qwe321qwe123", passwordTwo: "qwe321qwe124" })).toBe("Пароли не совпадают!");
    })

    test("Equal passwords with length <= 5", () => {
        expect(validatePassword("", { password: "qwe32", passwordTwo: "qwe32" })).toBe("Пароль должен содержать минимум 6 и максимум 40 символов!");
    })

    test("Empty first password", () => {
        expect(validatePassword("", { password: "", passwordTwo: "qwe321qwe123" })).toBe("Необходимо заполнить все поля для регистрации!");
    })

    test("Empty second password", () => {
        expect(validatePassword("", { password: "qwe321qwe123", passwordTwo: "" })).toBe("Необходимо заполнить все поля для регистрации!");
    })

    test("Empty passwords", () => {
        expect(validatePassword("", { password: "", passwordTwo: "" })).toBe("Необходимо заполнить все поля для регистрации!");
    })

    test("Undefined first password", () => {
        expect(validatePassword("", { password: undefined, passwordTwo: "qwe123" })).toBe("Необходимо заполнить все поля для регистрации!");
    })

    test("Undefined second password", () => {
        expect(validatePassword("", { password: "qwe123", passwordTwo: undefined })).toBe("Необходимо заполнить все поля для регистрации!");
    })

    test("Undefined passwords", () => {
        expect(validatePassword("", { password: undefined, passwordTwo: undefined })).toBe("Необходимо заполнить все поля для регистрации!");
    })

    test("Null first password", () => {
        expect(validatePassword("", { password: null, passwordTwo: "qwe123" })).toBe("Необходимо заполнить все поля для регистрации!");
    })

    test("Null second password", () => {
        expect(validatePassword("", { password: "qwe123", passwordTwo: null })).toBe("Необходимо заполнить все поля для регистрации!");
    })

    test("Null passwords", () => {
        expect(validatePassword("", { password: null, passwordTwo: null })).toBe("Необходимо заполнить все поля для регистрации!");
    })
})

describe("validateEmail", () => {
    test("Correct email", () => {
        expect(validateEmail("language.app@gmail.com")).toBe(true);
    })

    test("Incorrect email", () => {
        expect(validateEmail("language.app@gmail.")).toBe("Введенный email не валиден!");
    })

    test("Incorrect email", () => {
        expect(validateEmail("language.app.gmail.com")).toBe("Введенный email не валиден!");
    })

    test("Empty email", () => {
        expect(validateEmail("")).toBe("Введенный email не валиден!");
    })

    test("Undefined email", () => {
        expect(validateEmail(undefined)).toBe("Введенный email не валиден!");
    })

    test("Null email", () => {
        expect(validateEmail(null)).toBe("Введенный email не валиден!");
    })
})