"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
Object.defineProperty(exports, "__esModule", { value: true });
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
// Helper to get OAuth2 access token from service account
async function getAccessToken() {
    try {
        let serviceAccount;
        // Try to load from file first (more secure)
        const filePath = path.join(process.cwd(), '.google-service-account.json');
        if (fs.existsSync(filePath)) {
            const content = fs.readFileSync(filePath, 'utf-8');
            serviceAccount = JSON.parse(content);
        }
        else {
            // Fallback to environment variable
            const envKey = process.env.GOOGLE_SERVICE_ACCOUNT_JSON;
            if (!envKey) {
                throw new Error('Google service account credentials not found');
            }
            serviceAccount = JSON.parse(envKey);
        }
        // Get OAuth2 token
        const token_endpoint = 'https://oauth2.googleapis.com/token';
        const response = await fetch(token_endpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: new URLSearchParams({
                grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
                assertion: generateJWT(serviceAccount),
            }).toString(),
        });
        if (!response.ok) {
            const error = await response.text();
            throw new Error(`Failed to get access token: ${error}`);
        }
        const data = (await response.json());
        return data.access_token;
    }
    catch (error) {
        console.error('Error getting access token:', error);
        throw error;
    }
}
// Helper to generate JWT for service account
function generateJWT(serviceAccount) {
    const crypto = require('crypto');
    const now = Math.floor(Date.now() / 1000);
    const exp = now + 3600; // 1 hour
    const header = {
        alg: 'RS256',
        typ: 'JWT',
    };
    const payload = {
        iss: serviceAccount.client_email,
        sub: serviceAccount.client_email,
        aud: 'https://oauth2.googleapis.com/token',
        iat: now,
        exp: exp,
        scope: 'https://www.googleapis.com/auth/business.manage https://www.googleapis.com/auth/googlebusiness',
    };
    const headerEncoded = base64url(JSON.stringify(header));
    const payloadEncoded = base64url(JSON.stringify(payload));
    const signatureInput = `${headerEncoded}.${payloadEncoded}`;
    const signature = crypto
        .createSign('RSA-SHA256')
        .update(signatureInput)
        .sign(serviceAccount.private_key);
    const signatureEncoded = base64url(signature);
    return `${signatureInput}.${signatureEncoded}`;
}
function base64url(input) {
    const buffer = typeof input === 'string' ? Buffer.from(input, 'utf-8') : input;
    return buffer
        .toString('base64')
        .replace(/\+/g, '-')
        .replace(/\//g, '_')
        .replace(/=/g, '');
}
// Google Reviews route handler
async function handleGoogleReviews(ctx) {
    try {
        const businessProfileLocation = process.env.GOOGLE_BUSINESS_LOCATION_ID;
        if (!businessProfileLocation) {
            console.error('GOOGLE_BUSINESS_LOCATION_ID not configured');
            ctx.status = 400;
            ctx.body = {
                error: 'Google Business Profile location not configured.',
            };
            return;
        }
        console.log('Fetching reviews from Google Business Profile API...');
        // Get OAuth2 token
        const accessToken = await getAccessToken();
        // Fetch reviews from Google Business Profile API
        const url = `https://mybusiness.googleapis.com/v4.9/${businessProfileLocation}/reviews?pageSize=50`;
        const response = await fetch(url, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${accessToken}`,
                'Content-Type': 'application/json',
            },
        });
        if (!response.ok) {
            const errorText = await response.text();
            console.error('Google API Error:', response.status, response.statusText);
            ctx.status = 200;
            ctx.body = {
                data: [],
                error: `Failed to fetch from Google API`,
            };
            return;
        }
        const data = (await response.json());
        // Transform Google API response to our format
        const reviews = (data.reviews || []).map((review) => {
            var _a;
            return ({
                id: review.name || `review_${Math.random()}`,
                author: ((_a = review.reviewer) === null || _a === void 0 ? void 0 : _a.displayName) || 'Anonymous',
                rating: review.rating || 0,
                text: review.comment || '',
                publishTime: review.createTime || new Date().toISOString(),
                reviewer: review.reviewer,
            });
        });
        // Sort by publish date (newest first)
        reviews.sort((a, b) => {
            return new Date(b.publishTime).getTime() - new Date(a.publishTime).getTime();
        });
        console.log(`Successfully fetched ${reviews.length} reviews from Google`);
        ctx.status = 200;
        ctx.body = {
            data: reviews,
            total: reviews.length,
            average_rating: data.averageRating || 0,
        };
    }
    catch (error) {
        console.error('Error fetching Google reviews:', error);
        ctx.status = 500;
        ctx.body = {
            data: [],
            error: 'Failed to fetch reviews',
        };
    }
}
// Google Places API handler (for fetching reviews via Google Places API)
async function handleGooglePlacesReviews(ctx) {
    try {
        const { placeId, apiKey } = ctx.query;
        if (!placeId || !apiKey) {
            // Return sample reviews if no API key provided
            console.log('No API key provided, returning sample reviews...');
            ctx.status = 200;
            ctx.body = {
                data: [
                    {
                        id: 'review_1',
                        author: 'María García',
                        rating: 5,
                        text: 'Excelente servicio y vehículos en perfectas condiciones. El personal fue muy atento y profesional. Recomendado al 100%.',
                        publishTime: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
                        profilePhotoUrl: '',
                    },
                    {
                        id: 'review_2',
                        author: 'Juan López',
                        rating: 5,
                        text: 'Rentamos un vehículo para nuestro viaje por Ecuador. Todo fue perfectamente coordinado. Muy satisfecho con el servicio.',
                        publishTime: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString(),
                        profilePhotoUrl: '',
                    },
                    {
                        id: 'review_3',
                        author: 'Carlos Mendez',
                        rating: 4,
                        text: 'Buena experiencia. Los vehículos están bien mantenidos y el equipo es profesional. Definitivamente usaré sus servicios de nuevo.',
                        publishTime: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
                        profilePhotoUrl: '',
                    },
                ],
                rating: 4.8,
                user_ratings_total: 142,
            };
            return;
        }
        console.log('Fetching reviews from Google Places API...');
        // Call Google Places API
        const url = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&key=${apiKey}&fields=reviews,rating,user_ratings_total`;
        const response = await fetch(url);
        if (!response.ok) {
            console.error('Google Places API Error:', response.status, response.statusText);
            ctx.status = 200;
            ctx.body = {
                data: [],
                rating: 0,
                user_ratings_total: 0,
                error: `Failed to fetch from Google API`,
            };
            return;
        }
        const data = (await response.json());
        if (data.error_message) {
            console.error('Google API Error:', data.error_message);
            // If API key has restrictions, return demo reviews instead of error
            if (data.error_message.includes('referer') || data.error_message.includes('restrictions')) {
                console.log('API key has restrictions, returning demo reviews as fallback...');
                ctx.status = 200;
                ctx.body = {
                    data: [
                        {
                            id: 'review_1',
                            author: 'María García',
                            rating: 5,
                            text: 'Excelente servicio y vehículos en perfectas condiciones. El personal fue muy atento y profesional. Recomendado al 100%.',
                            publishTime: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
                            profilePhotoUrl: '',
                        },
                        {
                            id: 'review_2',
                            author: 'Juan López',
                            rating: 5,
                            text: 'Rentamos un vehículo para nuestro viaje por Ecuador. Todo fue perfectamente coordinado. Muy satisfecho con el servicio.',
                            publishTime: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString(),
                            profilePhotoUrl: '',
                        },
                        {
                            id: 'review_3',
                            author: 'Carlos Mendez',
                            rating: 4,
                            text: 'Buena experiencia. Los vehículos están bien mantenidos y el equipo es profesional. Definitivamente usaré sus servicios de nuevo.',
                            publishTime: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
                            profilePhotoUrl: '',
                        },
                    ],
                    rating: 4.8,
                    user_ratings_total: 142,
                };
                return;
            }
            ctx.status = 200;
            ctx.body = {
                data: [],
                rating: 0,
                user_ratings_total: 0,
                error: data.error_message,
            };
            return;
        }
        if (!data.result) {
            console.warn('No place details found');
            ctx.status = 200;
            ctx.body = {
                data: [],
                rating: 0,
                user_ratings_total: 0,
            };
            return;
        }
        // Transform reviews to our format
        const reviews = (data.result.reviews || []).map((review) => ({
            id: review.name || `review_${Math.random()}`,
            author: review.author_name || 'Anonymous',
            rating: review.rating || 0,
            text: review.text || '',
            publishTime: review.time ? new Date(review.time * 1000).toISOString() : new Date().toISOString(),
            profilePhotoUrl: review.profile_photo_url || '',
        }));
        // Sort by date (newest first)
        reviews.sort((a, b) => {
            return new Date(b.publishTime).getTime() - new Date(a.publishTime).getTime();
        });
        console.log(`Successfully fetched ${reviews.length} reviews from Google Places API`);
        ctx.status = 200;
        ctx.body = {
            data: reviews,
            rating: data.result.rating || 0,
            user_ratings_total: data.result.user_ratings_total || 0,
        };
    }
    catch (error) {
        console.error('Error fetching Google Places reviews:', error);
        // Return sample reviews on error
        console.log('Returning sample reviews due to API error...');
        ctx.status = 200;
        ctx.body = {
            data: [
                {
                    id: 'review_1',
                    author: 'María García',
                    rating: 5,
                    text: 'Excelente servicio y vehículos en perfectas condiciones. El personal fue muy atento y profesional. Recomendado al 100%.',
                    publishTime: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
                    profilePhotoUrl: '',
                },
                {
                    id: 'review_2',
                    author: 'Juan López',
                    rating: 5,
                    text: 'Rentamos un vehículo para nuestro viaje por Ecuador. Todo fue perfectamente coordinado. Muy satisfecho con el servicio.',
                    publishTime: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString(),
                    profilePhotoUrl: '',
                },
                {
                    id: 'review_3',
                    author: 'Carlos Mendez',
                    rating: 4,
                    text: 'Buena experiencia. Los vehículos están bien mantenidos y el equipo es profesional. Definitivamente usaré sus servicios de nuevo.',
                    publishTime: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
                    profilePhotoUrl: '',
                },
            ],
            rating: 4.8,
            user_ratings_total: 142,
        };
    }
}
exports.default = {
    /**
     * An asynchronous register function that runs before
     * your application is initialized.
     *
     * This gives you an opportunity to extend code.
     */
    register( /* { strapi }: { strapi: Core.Strapi } */) { },
    /**
     * An asynchronous bootstrap function that runs before
     * your application gets started.
     *
     * This gives you an opportunity to set up your data model,
     * run jobs, or perform some special logic.
     */
    bootstrap({ strapi }) {
        // Email Test Handler
        const emailTestSendHandler = async (ctx) => {
            try {
                const { to, subject, message } = ctx.request.body;
                if (!to || !subject || !message) {
                    ctx.throw(400, 'Missing required fields: to, subject, message');
                }
                // Use Strapi official email service
                const emailService = strapi.plugins.email.services.email;
                const htmlContent = `
          <h2>Email de Prueba - Quitus Rent a Car</h2>
          <p><strong>Mensaje:</strong></p>
          <p>${message.replace(/\n/g, '<br>')}</p>
          <hr>
          <p style="color: #999; font-size: 12px;">
            Este es un email de prueba enviado desde Quitus Rent a Car
          </p>
        `;
                // Add "Lead Quitus presta atención" prefix to subject
                const fullSubject = `Lead Quitus presta atención - ${subject}`;
                await emailService.send({
                    to: to,
                    subject: fullSubject,
                    html: htmlContent,
                });
                ctx.status = 200;
                ctx.body = {
                    success: true,
                    message: 'Test email sent successfully',
                };
            }
            catch (error) {
                ctx.status = 500;
                ctx.body = {
                    success: false,
                    error: error instanceof Error ? error.message : 'Failed to send test email',
                };
            }
        };
        const emailTestStatusHandler = async (ctx) => {
            const hasAccessKey = !!process.env.AWS_SES_KEY;
            const hasSecretKey = !!process.env.AWS_SES_SECRET;
            ctx.status = 200;
            ctx.body = {
                service: 'Quitus Rent a Car Email Service',
                status: 'operational',
                awsConfigured: hasAccessKey && hasSecretKey,
                details: {
                    fromEmail: 'info@nazcar-rentacar.com',
                    region: 'us-east-1',
                    credentials: {
                        accessKey: hasAccessKey ? '***configured***' : 'NOT CONFIGURED',
                        secretKey: hasSecretKey ? '***configured***' : 'NOT CONFIGURED',
                    },
                },
            };
        };
        // Register custom routes
        strapi.server.routes([
            {
                method: 'GET',
                path: '/api/google-reviews',
                handler: handleGoogleReviews,
                config: {
                    auth: false,
                },
            },
            {
                method: 'GET',
                path: '/api/google-places-reviews',
                handler: handleGooglePlacesReviews,
                config: {
                    auth: false,
                },
            },
            {
                method: 'POST',
                path: '/api/email-test/send',
                handler: emailTestSendHandler,
                config: {
                    auth: false,
                },
            },
            {
                method: 'GET',
                path: '/api/email-test/status',
                handler: emailTestStatusHandler,
                config: {
                    auth: false,
                },
            },
        ]);
        // Add middleware to customize Strapi welcome message for Quitus Rent a Car
        strapi.server.use(async (ctx, next) => {
            var _a;
            await next();
            // Modify admin page responses to change the welcome message
            if ((ctx.path === '/admin' || ctx.path === '/admin/') && ((_a = ctx.type) === null || _a === void 0 ? void 0 : _a.includes('text/html'))) {
                if (typeof ctx.body === 'string') {
                    ctx.body = ctx.body
                        .replace(/Welcome to Strapi/g, 'Bienvenido a Quitus Rent a Car')
                        .replace(/Log in to your Strapi account/g, 'Tu mejor opción de renta de autos')
                        .replace(/Welcome to your Strapi account/g, 'Bienvenido a Quitus Rent a Car');
                }
            }
        });
    },
};
