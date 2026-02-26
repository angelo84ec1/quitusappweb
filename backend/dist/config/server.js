"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = ({ env }) => ({
    host: env('HOST', '0.0.0.0'),
    port: env.int('PORT', 1338),
    app: {
        keys: env.array('APP_KEYS'),
    },
    cors: {
        enabled: true,
        origin: [
            'https://quitus.wappiad.com',
            'https://www.quitus.wappiad.com',
            'http://localhost:3000',
            'http://localhost:3005',
        ],
        credentials: true,
    },
});
