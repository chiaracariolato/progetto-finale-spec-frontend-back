export type Product = {
    title: string;
    category: string;
    description: string;
    minPlayers: number;
    maxPlayers: number;
    image: string;
    publisher: string;
    releaseYear: number;
    minAge: number;
    playTime: number;
    difficulty: "Easy" | "Medium" | "Difficult";
    price: number;
    rating: number;
};