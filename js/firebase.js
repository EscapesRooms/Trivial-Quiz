import { initializeApp } from "https://www.gstatic.com/firebasejs/12.2.1/firebase-app.js";
import { getAuth, signInAnonymously } from "https://www.gstatic.com/firebasejs/12.2.1/firebase-auth.js";
import {
    getFirestore,
    collection,
    doc,
    getDoc,
    getDocs,
    orderBy,
    query,
    setDoc
} from "https://www.gstatic.com/firebasejs/12.2.1/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyBonaZQAH_5whKokDV8lnl2eP70WINPRTw",
    authDomain: "quiz-teams-414d7.firebaseapp.com",
    projectId: "quiz-teams-414d7",
    storageBucket: "quiz-teams-414d7.firebasestorage.app",
    messagingSenderId: "834996635016",
    appId: "1:834996635016:web:c48a60c6643d27bb6c263d"
};

export const firebaseProjectId = firebaseConfig.projectId;

const app = initializeApp(firebaseConfig, "trivial-quiz");
const auth = getAuth(app);
const db = getFirestore(app);

export async function getPlayerId() {
    if (auth.currentUser) {
        return auth.currentUser.uid;
    }

    const credential = await signInAnonymously(auth);
    return credential.user.uid;
}

export async function saveScore(playerName, score) {
    const playerId = await getPlayerId();
    const playerRef = doc(db, "Trivial-Quiz", playerId);
    const previousScore = await getDoc(playerRef);
    const bestScore = previousScore.exists()
        ? Math.max(score, previousScore.data().score)
        : score;

    await setDoc(playerRef, {
        playerId,
        playerName,
        team: "General",
        score: bestScore,
        updatedAt: new Date().toISOString()
    });

    return playerId;
}

export async function getRanking() {
    await getPlayerId();
    const players = collection(db, "Trivial-Quiz");
    const rankingQuery = query(players, orderBy("score", "desc"));
    const snapshot = await getDocs(rankingQuery);

    return snapshot.docs
        .map(player => ({ id: player.id, ...player.data() }))
        .sort((a, b) => b.score - a.score || Date.parse(b.updatedAt) - Date.parse(a.updatedAt))
        .slice(0, 10);
}
