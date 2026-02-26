"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = ({ env }) => ({
    email: {
        config: {
            provider: 'amazon-ses',
            providerOptions: {
                key: env('AWS_SES_KEY'),
                secret: env('AWS_SES_SECRET'),
                amazon: `https://email.${env('AWS_SES_REGION', 'us-east-1')}.amazonaws.com`,
            },
            settings: {
                defaultFrom: 'info@nazcar-rentacar.com',
                defaultReplyTo: 'info@nazcar-rentacar.com',
            },
        },
    },
});
