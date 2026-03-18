import helmet from "helmet";

const getHelmetConfig = () => {
    const isDevelopment = process.env.NODE_ENV === "development";

    return helmet({
        contentSecurityPolicy: false, // API returns JSON, no frontend
        hidePoweredBy: true,
        noSniff: true,
        frameguard: { action: "deny" },

        // Only enable HSTS in production
        hsts: isDevelopment
            ? false
            : {
                  maxAge: 31536000,
                  includeSubDomains: true,
                  preload: true,
              },
    });
};

export default getHelmetConfig;