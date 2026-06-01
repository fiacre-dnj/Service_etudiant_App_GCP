export interface AppConfig {
  port: number;
  mongoUri: string;
  jwt: {
    secret: string;
  };
  corsOrigin: string;
}

export default (): AppConfig => ({
  port: parseInt(process.env.PORT ?? '3000', 10),
  mongoUri: process.env.MONGODB_URI ?? 'mongodb://localhost:27017/etudiant',
  jwt: {
    secret: process.env.JWT_SECRET ?? 'change-me-in-production',
  },
  corsOrigin: process.env.CORS_ORIGIN ?? 'http://localhost:5173',
});
