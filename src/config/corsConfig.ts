import { credential } from "firebase-admin";

const getCorsOptions = () => {
    const isDevelopment: boolean = process.env.NODE_ENV === "development";

    if(isDevelopment) {
        // allow all origins (or none) for easy testing
        return {
            origin: true,
            credentials: true
        }
    };

    return {
        origin: process.env.ALLOWED_ORIGINS?.split(",") || [],
        credentials: true,
        methods: ["GET", "POST", "PUT", "DELETE"],
        allowedHeader: ["Content-Type", "Authorization"]
    };
}

export default getCorsOptions;