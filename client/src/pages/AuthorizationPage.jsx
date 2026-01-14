import LoginForm from "../components/LoginForm";
import { container } from "../utils/tailwind_classes.js";

const AuthorizationPage = () => {
    return (
        <div className={container}>
            <LoginForm />
        </div >
    )
}

export default AuthorizationPage;