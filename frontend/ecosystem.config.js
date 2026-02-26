export default {
  apps: [
    {
      name: 'nuxt-quitus-frontend',
      cwd: '/root/quitus/frontbackquitus/frontend',
      script: 'node',
      args: '.output/server/index.mjs',
      env: {
        NODE_ENV: 'production',
        HOST: '0.0.0.0',
        PORT: 3005,
        NITRO_PORT: 3005,
      },
      max_memory_restart: '500M',
      error_file: './logs/pm2-error.log',
      out_file: './logs/pm2-out.log',
      time: true,
      instances: 1,
      exec_mode: 'fork'
    }
  ]
};
