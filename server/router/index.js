import { Router } from "express";
import { registration, authorization, logout, activate, refresh, getUsers, banUser, getUserStatus, setSiteLang, setLearnLang } from "../controllers/user-controller.js";
import { registrationValidation } from "../validation/user-data-validation.js";
import { authorizationMiddleware } from "../middlewares/auth-middleware.js";
import { getVocabulary, addWord, removeWord, addWordToPersonalVocabulary, removeWordFromPersonalVocabulary } from "../controllers/vocabulary-controller.js";
import { getWords, getSentences, setScore } from "../controllers/games-controller.js";

const router = new Router();

router.post("/registration", registrationValidation, registration);
router.post("/authorization", authorization);
router.post("/logout", logout);
router.get("/activate/:link", activate);
router.get("/refresh", refresh);

router.post("/ban-user", authorizationMiddleware, banUser);
router.post("/user-status", authorizationMiddleware, getUserStatus);
router.post("/set-site-lang", authorizationMiddleware, setSiteLang);
router.post("/set-learn-lang", authorizationMiddleware, setLearnLang);

router.post("/vocabulary", getVocabulary);
router.post("/add-word", authorizationMiddleware, addWord);
router.post("/remove-word", authorizationMiddleware, removeWord);

router.post("/get-words", authorizationMiddleware, getWords);
router.post("/make-sentences", authorizationMiddleware, getSentences);

router.post("/add-word-to-personal-vocabulary", authorizationMiddleware, addWordToPersonalVocabulary);
router.post("/remove-word-from-personal-vocabulary", authorizationMiddleware, removeWordFromPersonalVocabulary);

router.put("/score", authorizationMiddleware, setScore);
router.get("/rating", authorizationMiddleware, getUsers);

export default router;