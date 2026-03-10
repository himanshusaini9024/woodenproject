module.exports = {
  apps: [
    {
      name: 'ws-front',
      script: 'node_modules/next/dist/bin/next',
      args: 'start', // Use 'start' to launch the app in production mode
      instances: 12,
      exec_mode: 'cluster',
      watch: false,
      autorestart: true,
      max_memory_restart: '14G',
      env: {
        NODE_ENV: 'production',
        PORT: 3000,
      },
      env_development: {
        NODE_ENV: 'development',
      },
    },
  ],
};
