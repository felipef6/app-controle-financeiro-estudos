const requiredEnvVars = ["PORT", "DATABASE_URL", "JWT_SECRET", "NODE_ENV"];

const missingVars = [];

requiredEnvVars.forEach((varName) => {
  if (!process.env[varName]) {
    missingVars.push(varName);
  }
});

if (missingVars.length > 0) {
  throw new Error(`Erro de configuração: ${missingVars.join(',')}`);
}

export const env = {
  PORT: Number(process.env.PORT) || 3001,
  DATABASE: process.env.DATABASE_URL,
  IS_DEV: process.env.NODE_ENV === "development",
  JWT_TOKEN: process.env.JWT_SECRET,
};
