module.exports = {
  apps: [
    {
      name: 'strapi-apiquitus',
      cwd: '/root/quitus/frontbackquitus/backend',
      script: 'npm',
      args: 'start',
      env: {
        NODE_ENV: 'production',
        HOST: '0.0.0.0',
        PORT: 1338,
      },
      max_memory_restart: '500M',
      error_file: './logs/pm2-error.log',
      out_file: './logs/pm2-out.log',
      time: true
    }
  ]
};
