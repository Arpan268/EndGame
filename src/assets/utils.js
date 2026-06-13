import { randomWords } from "./randomWords";

export function getRandomWord() {
    const randomIndex = Math.floor(Math.random() * randomWords.length);
    return randomWords[randomIndex];
}