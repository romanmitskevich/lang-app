import commonReducer, { commonSlice } from "./commonSlice";

const { setBurger } = commonSlice.actions;

describe("commonReducer", () => {
    test('Should return the initial state', () => {
        expect(commonReducer(undefined, { type: undefined })).toEqual({
            burgerIsOpen: false
        });
    })

    test('Should handle setBurger to an existing state', () => {
        const previousState = {
            burgerIsOpen: true
        }

        expect(commonReducer(previousState, setBurger())).toEqual({
            burgerIsOpen: false
        });
    })
})