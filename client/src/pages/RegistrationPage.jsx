import RegistrationForm from "../components/RegistrationForm";
import { container } from "../utils/tailwind_classes.js";

const RegistrationPage = () => {
    return (
        <div className={container}>
            <RegistrationForm />
        </div >
    )
}

export default RegistrationPage;