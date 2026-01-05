export const APP_CONFIG = 'APP_CONFIG';

export const AppConfigProvider = {
  provide: APP_CONFIG,
  useFactory: () => ({
    appName: 'Nest Project',
    version: '1.0.0',
    environment: process.env.NODE_ENV || 'development',
  }),
};
