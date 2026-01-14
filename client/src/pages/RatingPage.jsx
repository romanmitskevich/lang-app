import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { container } from "../utils/tailwind_classes.js";
import { useLoadingAuthSelector, useUsersSelector } from "../store/selectors/authorizationSelector";
import { fetchGetUsers } from "../store/thunks/authThunks/fetchGetUsers.js";
import UserRating from "../components/UserRating.jsx";
import uniqueId from "lodash/uniqueId";
import Loader from "../components/Loader.jsx";
import { useTranslation } from "react-i18next";

const RatingPage = () => {
    const { t } = useTranslation();
    const ratingHeader = t('rating', { returnObjects: true });

    const dispatch = useDispatch();
    const users = useSelector(useUsersSelector);
    const isLoading = useSelector(useLoadingAuthSelector);

    useEffect(() => {
        dispatch(fetchGetUsers());
    }, [dispatch]);

    return (
        <div className={`${container} relative min-h-screen gap-12 mb-20`}>
            <UserRating currentUser={ratingHeader} index={`№`} />
            {
                users?.map((user, index) => {
                    return <UserRating key={uniqueId("userRating_")} currentUser={user} index={index + 1} />;
                })
            }

            {isLoading && <Loader position={"w-full absolute top-1/2"} />}
        </div>
    )
}

export default RatingPage;