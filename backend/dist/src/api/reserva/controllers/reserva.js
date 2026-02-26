"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const email_1 = __importDefault(require("../../../services/email"));
const controller = {
    async find(ctx) {
        const resource = ctx.state.route.resource || 'api::reserva.reserva';
        ctx.body = await strapi.entityService.findMany(resource, ctx.query);
    },
    async findOne(ctx) {
        const { id } = ctx.params;
        const resource = ctx.state.route.resource || 'api::reserva.reserva';
        ctx.body = await strapi.entityService.findOne(resource, id, ctx.query);
    },
    async create(ctx) {
        const resource = ctx.state.route.resource || 'api::reserva.reserva';
        const reserva = await strapi.entityService.create(resource, {
            data: ctx.request.body,
            populate: ['usuario', 'vehiculo'],
        });
        // Send confirmation email asynchronously
        try {
            // Load full data including relations and media
            const reservaWithRelations = await strapi.entityService.findOne(resource, reserva.id, {
                populate: {
                    usuario: true,
                    vehiculo: {
                        populate: ['imagen'],
                    },
                },
            });
            if (reservaWithRelations === null || reservaWithRelations === void 0 ? void 0 : reservaWithRelations.usuario) {
                const usuario = reservaWithRelations.usuario;
                const vehiculo = reservaWithRelations.vehiculo;
                const userEmail = usuario.email || usuario.email_usuario || '';
                const userName = usuario.nombre || usuario.nombre_usuario || 'Cliente';
                const vehiculoNombre = (vehiculo === null || vehiculo === void 0 ? void 0 : vehiculo.modelo) ? `${vehiculo.marca || ''} ${vehiculo.modelo}`.trim() : 'Vehículo seleccionado';
                // Handle image URL - could be full URL or partial path
                let imagenVehiculo = '';
                if (vehiculo === null || vehiculo === void 0 ? void 0 : vehiculo.imagen) {
                    if (typeof vehiculo.imagen === 'object' && vehiculo.imagen.url) {
                        imagenVehiculo = vehiculo.imagen.url.startsWith('http')
                            ? vehiculo.imagen.url
                            : `https://apiquitus.wappiad.com${vehiculo.imagen.url}`;
                    }
                    else if (typeof vehiculo.imagen === 'string') {
                        imagenVehiculo = vehiculo.imagen.startsWith('http')
                            ? vehiculo.imagen
                            : `https://apiquitus.wappiad.com${vehiculo.imagen}`;
                    }
                }
                console.log(`📧 Enviando email de confirmación de reserva a: ${userEmail}`);
                // Send reservation confirmation to user
                await sendReservationConfirmationEmail({
                    nombre: userName,
                    email: userEmail,
                    numeroReserva: reservaWithRelations.numeroReserva,
                    fechaInicio: reservaWithRelations.desde,
                    fechaFin: reservaWithRelations.hasta,
                    vehiculo: vehiculoNombre,
                    imagenVehiculo: imagenVehiculo,
                    total: reservaWithRelations.total,
                });
                // Send admin notification
                await sendReservationAdminEmail({
                    nombre: userName,
                    email: userEmail,
                    numeroReserva: reservaWithRelations.numeroReserva,
                    fechaInicio: reservaWithRelations.desde,
                    fechaFin: reservaWithRelations.hasta,
                    vehiculo: vehiculoNombre,
                    imagenVehiculo: imagenVehiculo,
                    total: reservaWithRelations.total,
                    telefono: usuario.telefono || usuario.telefono_usuario,
                });
                console.log('✅ Emails de reserva enviados correctamente');
            }
            else {
                console.warn('⚠️ No se encontró información del usuario para enviar email de reserva');
            }
        }
        catch (emailError) {
            console.error('⚠️ Error al enviar emails de reserva:', emailError);
            // No lanzamos el error para que la reserva se guarde de todas formas
        }
        ctx.body = reserva;
    },
    async update(ctx) {
        const { id } = ctx.params;
        const resource = ctx.state.route.resource || 'api::reserva.reserva';
        ctx.body = await strapi.entityService.update(resource, id, {
            data: ctx.request.body,
        });
    },
    async delete(ctx) {
        const { id } = ctx.params;
        const resource = ctx.state.route.resource || 'api::reserva.reserva';
        ctx.body = await strapi.entityService.delete(resource, id);
    },
};
/**
 * Send reservation confirmation email to user
 */
async function sendReservationConfirmationEmail(data) {
    const htmlContent = `
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Reserva Confirmada - Quitus Rent a Car</title>
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background: linear-gradient(135deg, #f3b923 0%, #ff9800 100%); padding: 20px; line-height: 1.6; }
        .email-container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2); }
        .header { background: linear-gradient(135deg, #f3b923 0%, #ff9800 100%); padding: 40px 30px; text-align: center; color: white; }
        .header-logo { max-width: 150px; height: auto; margin-bottom: 15px; }
        .header h1 { font-size: 32px; margin-bottom: 10px; font-weight: 700; }
        .header p { font-size: 16px; opacity: 0.95; }
        .ornament { font-size: 64px; margin: 20px 0; animation: pulse 2s ease-in-out infinite; }
        @keyframes pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.1); } }
        .personal-greeting { background: linear-gradient(135deg, #fff8e1 0%, #ffe0b2 100%); padding: 25px 30px; text-align: center; border-bottom: 3px solid #f3b923; }
        .personal-greeting h2 { font-size: 26px; color: #ff6f00; font-weight: 700; margin-bottom: 8px; }
        .personal-greeting p { font-size: 16px; color: #ff9800; font-weight: 500; }
        .content { padding: 40px 30px; color: #333; }
        .content p { margin-bottom: 20px; font-size: 16px; line-height: 1.8; }
        .vehicle-image { text-align: center; margin: 30px 0; }
        .vehicle-image img { max-width: 100%; height: auto; border-radius: 12px; box-shadow: 0 4px 12px rgba(243, 185, 35, 0.2); }
        .success-box { background: linear-gradient(135deg, #fff8e1 0%, #ffe0b2 100%); border-left: 5px solid #f3b923; padding: 25px; margin: 30px 0; border-radius: 8px; }
        .success-box p { color: #ff6f00; font-size: 16px; margin: 8px 0; text-align: center; font-weight: 600; line-height: 1.6; }
        .confirmation-number { background: linear-gradient(135deg, #f3b923 0%, #ff9800 100%); color: white; padding: 30px; margin: 30px 0; border-radius: 12px; text-align: center; }
        .confirmation-number .label { font-size: 14px; font-weight: bold; text-transform: uppercase; opacity: 0.95; }
        .confirmation-number .code { font-size: 36px; color: white; font-weight: bold; font-family: monospace; margin-top: 10px; letter-spacing: 2px; }
        .details-box { background-color: #f9f9f9; border-left: 4px solid #f3b923; padding: 25px; margin: 30px 0; border-radius: 8px; }
        .detail-row { display: flex; margin-bottom: 15px; padding-bottom: 12px; border-bottom: 1px solid #eee; }
        .detail-label { font-weight: bold; color: #ff6f00; min-width: 140px; }
        .detail-value { color: #333; flex: 1; font-weight: 600; }
        .stats-box { background: linear-gradient(135deg, #fff8e1 0%, #ffe0b2 100%); border: 3px solid #f3b923; padding: 30px; margin: 30px 0; border-radius: 12px; }
        .stats-box h3 { color: #ff6f00; font-size: 24px; margin-bottom: 20px; font-weight: 700; text-align: center; }
        .stats-item { background: white; padding: 15px; margin: 12px 0; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
        .stats-item p { color: #ff6f00; font-size: 15px; margin: 5px 0; font-weight: 600; }
        .total-section { background: linear-gradient(135deg, #fff3e0 0%, #ffe0b2 100%); border-left: 5px solid #ff9800; padding: 30px; margin: 30px 0; border-radius: 12px; text-align: center; }
        .total-label { color: #ff6f00; font-weight: bold; margin-bottom: 15px; font-size: 14px; text-transform: uppercase; }
        .total-amount { font-size: 36px; font-weight: bold; color: #f3b923; margin: 15px 0; }
        .steps-box { background: #f0f8ff; border-left: 4px solid #2196F3; padding: 25px; margin: 30px 0; border-radius: 8px; }
        .steps-box h4 { color: #1565c0; font-size: 18px; margin-bottom: 15px; }
        .steps-box ol { margin-left: 20px; }
        .steps-box li { color: #333; margin: 10px 0; font-weight: 500; }
        .cta-section { text-align: center; margin: 40px 0; padding: 40px 30px; background: linear-gradient(135deg, #f3b923 0%, #ff9800 100%); border-radius: 16px; box-shadow: 0 8px 20px rgba(243, 185, 35, 0.3); }
        .cta-section h3 { color: #ffffff; font-size: 28px; margin-bottom: 15px; font-weight: 700; }
        .cta-section p { color: #ffffff; font-size: 16px; margin-bottom: 15px; opacity: 0.95; }
        .cta-button { display: inline-block; padding: 18px 40px; background: #ffffff; color: #f3b923 !important; text-decoration: none; border-radius: 50px; font-weight: 700; font-size: 16px; box-shadow: 0 6px 20px rgba(255, 255, 255, 0.3); transition: all 0.3s ease; border: none; margin: 10px; }
        .cta-button:hover { transform: translateY(-3px); box-shadow: 0 10px 30px rgba(255, 255, 255, 0.5); }
        .divider { height: 3px; background: linear-gradient(90deg, transparent, #f3b923, transparent); margin: 40px 0; }
        .footer { background: linear-gradient(135deg, #2c3e50 0%, #34495e 100%); padding: 30px; text-align: center; }
        .footer-logo { max-width: 140px; height: auto; margin-bottom: 15px; filter: brightness(0) invert(1); }
        .footer p { font-size: 13px; color: #bdc3c7; margin: 5px 0; }
        .footer-links { margin-top: 15px; }
        .footer-links a { color: #f3b923 !important; text-decoration: none; margin: 0 10px; font-size: 13px; font-weight: 500; }
        @media only screen and (max-width: 600px) { .header h1 { font-size: 26px; } .ornament { font-size: 48px; } .cta-button { display: block; margin: 10px 0; } .content { padding: 30px 20px; } }
      </style>
    </head>
    <body>
      <div class="email-container">
        <div class="header">
          <img src="https://apiquitus.wappiad.com/uploads/cropped_logoquitusweb_9975b0faef.png" alt="Quitus Logo" class="header-logo">
          <div class="ornament">🎉</div>
          <h1>¡Reserva Confirmada!</h1>
          <p>Tu vehículo está listo para ti</p>
        </div>

        <div class="personal-greeting">
          <h2>¡Hola <strong>${data.nombre}</strong>! 👋</h2>
          <p>Tu reserva ha sido confirmada exitosamente</p>
        </div>

        <div class="content">
          <div class="success-box">
            <span style="font-size: 48px; display: block; margin-bottom: 15px;">✅</span>
            <p><strong>Tu reserva fue procesada correctamente. Guarda este número para tu referencia.</strong></p>
          </div>

          <div class="confirmation-number">
            <div class="label">📍 Número de Confirmación</div>
            <div class="code">#${data.numeroReserva}</div>
          </div>

          ${data.imagenVehiculo
        ? `<div class="vehicle-image">
                   <img src="${data.imagenVehiculo}" alt="${data.vehiculo}">
                 </div>`
        : ''}

          <div class="stats-box">
            <h3>🚗 Detalles de tu Reserva</h3>

            <div class="detail-row">
              <div class="detail-label">Vehículo:</div>
              <div class="detail-value">${data.vehiculo}</div>
            </div>

            <div class="detail-row">
              <div class="detail-label">📅 Retiro:</div>
              <div class="detail-value">${formatDate(data.fechaInicio)}</div>
            </div>

            <div class="detail-row">
              <div class="detail-label">📅 Entrega:</div>
              <div class="detail-value">${formatDate(data.fechaFin)}</div>
            </div>

            <div class="detail-row">
              <div class="detail-label">⏱️ Duración:</div>
              <div class="detail-value">${calculateDays(data.fechaInicio, data.fechaFin)} días</div>
            </div>
          </div>

          <div class="total-section">
            <div class="total-label">Monto Total a Pagar</div>
            <div class="total-amount">$${data.total.toFixed(2)}</div>
          </div>

          <div class="divider"></div>

          <div class="steps-box">
            <h4>✓ Próximos Pasos:</h4>
            <ol>
              <li><strong>Realiza el pago</strong> antes de tu fecha de retiro</li>
              <li><strong>Presenta tu documento de identidad</strong> original en nuestras oficinas</li>
              <li><strong>Inspecciona el vehículo</strong> y firma el contrato</li>
              <li><strong>¡Disfruta tu viaje!</strong> 🚗</li>
            </ol>
          </div>

          <div class="cta-section">
            <h3>¿Tienes Preguntas?</h3>
            <p>Estamos aquí para ayudarte 24/7</p>
            <div>
              <a href="https://wa.me/593984123456?text=Hola%20Quitus%20tengo%20preguntas%20sobre%20mi%20reserva" class="cta-button">💬 Contáctanos por WhatsApp</a>
            </div>
          </div>

          <div style="background: #fff8e1; border-left: 5px solid #f3b923; padding: 20px; margin: 30px 0; border-radius: 8px;">
            <p style="color: #ff6f00; font-weight: 600; margin: 0;">
              📍 <strong>Ubicación:</strong> Amazonas N49-179 y Juan Holguín, frente al Parque Bicentenario, Quito
            </p>
            <p style="color: #ff6f00; font-weight: 600; margin: 10px 0 0 0;">
              📞 <strong>Teléfono:</strong> +593-6041021
            </p>
          </div>
        </div>

        <div class="footer">
          <img src="https://apiquitus.wappiad.com/uploads/cropped_logoquitusweb_9975b0faef.png" alt="Quitus Logo" class="footer-logo">
          <p><strong style="color: #f3b923;">Quitus Rent a Car</strong></p>
          <p>Alquiler de Vehículos en Quito, Ecuador</p>
          <div class="footer-links">
            <a href="https://www.quitus-rentacar.com">Web</a>
            <a href="tel:+593-6041021">Llamar</a>
            <a href="https://wa.me/593984123456">WhatsApp</a>
          </div>
          <p style="margin-top: 15px; font-size: 11px;">
            © 2026 Quitus Rent a Car. Todos los derechos reservados.<br>
            Si no deseas recibir más emails, <a href="mailto:info@quitus-rentacar.com?subject=Darme%20de%20baja" style="color: #f3b923;">avísanos aquí</a>.
          </p>
        </div>
      </div>
    </body>
    </html>
  `;
    try {
        await email_1.default.sendEmail({
            to: data.email,
            cc: ['nazcar_rent_a_car@hotmail.com', 'aluna@wappiad.com', 'gerencia@nazcar-rentacar.com'],
            subject: `✅ Reserva Confirmada #${data.numeroReserva} - Quitus Rent a Car 🚗`,
            html: htmlContent,
        });
        console.log(`✅ Email de confirmación de reserva enviado a ${data.email}`);
    }
    catch (error) {
        console.error(`❌ Error al enviar email de confirmación de reserva:`, error);
        throw error;
    }
}
/**
 * Send reservation admin notification email
 */
async function sendReservationAdminEmail(data) {
    const htmlContent = `
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Nueva Reserva - Quitus Admin</title>
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 20px; }
        .email-container { max-width: 700px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2); }
        .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 40px 30px; text-align: center; color: white; }
        .header-logo { max-width: 150px; height: auto; margin-bottom: 15px; filter: brightness(0) invert(1); }
        .header h1 { font-size: 32px; margin-bottom: 10px; font-weight: 700; }
        .alert { background-color: #fff3cd; border-left: 5px solid #ff9800; padding: 20px 30px; margin: 20px 0; border-radius: 4px; color: #856404; font-weight: bold; text-align: center; }
        .content { padding: 40px 30px; }
        .section { margin-bottom: 30px; }
        .section-title { color: #667eea; font-weight: bold; font-size: 14px; margin-bottom: 12px; text-transform: uppercase; border-bottom: 2px solid #667eea; padding-bottom: 8px; }
        .field { margin-bottom: 12px; display: flex; }
        .field-label { color: #666; font-size: 12px; font-weight: bold; width: 140px; text-transform: uppercase; }
        .field-value { color: #333; font-size: 14px; flex: 1; font-weight: 600; }
        .vehicle-image { text-align: center; margin: 20px 0; }
        .vehicle-image img { max-width: 100%; height: auto; border-radius: 12px; max-height: 300px; }
        .total { background: linear-gradient(135deg, #f3b923 0%, #ff9800 100%); padding: 30px; text-align: center; border-radius: 12px; margin: 30px 0; }
        .total-label { color: white; font-weight: bold; margin-bottom: 10px; }
        .total-amount { font-size: 36px; font-weight: bold; color: white; }
        .footer { background: linear-gradient(135deg, #2c3e50 0%, #34495e 100%); padding: 30px; text-align: center; }
        .footer p { font-size: 13px; color: #bdc3c7; margin: 5px 0; }
      </style>
    </head>
    <body>
      <div class="email-container">
        <div class="header">
          <img src="https://apiquitus.wappiad.com/uploads/cropped_logoquitusweb_9975b0faef.png" alt="Quitus Logo" class="header-logo">
          <h1>🚗 Nueva Reserva Confirmada</h1>
          <p>Panel de Administración - Quitus Rent a Car</p>
        </div>

        <div class="alert">
          ✅ Una nueva reserva ha sido confirmada. Número: #${data.numeroReserva}
        </div>

        <div class="content">
          <div class="section">
            <div class="section-title">👤 Información del Cliente</div>
            <div class="field">
              <div class="field-label">Nombre:</div>
              <div class="field-value">${data.nombre}</div>
            </div>
            <div class="field">
              <div class="field-label">Email:</div>
              <div class="field-value"><a href="mailto:${data.email}" style="color: #667eea;">${data.email}</a></div>
            </div>
            ${data.telefono ? `
            <div class="field">
              <div class="field-label">Teléfono:</div>
              <div class="field-value"><a href="tel:${data.telefono}" style="color: #667eea;">${data.telefono}</a></div>
            </div>
            ` : ''}
          </div>

          <div class="section">
            <div class="section-title">🚗 Detalles de la Reserva</div>
            <div class="field">
              <div class="field-label">Número:</div>
              <div class="field-value">#${data.numeroReserva}</div>
            </div>
            <div class="field">
              <div class="field-label">Vehículo:</div>
              <div class="field-value"><strong>${data.vehiculo}</strong></div>
            </div>
            <div class="field">
              <div class="field-label">Fecha Retiro:</div>
              <div class="field-value">${formatDate(data.fechaInicio)}</div>
            </div>
            <div class="field">
              <div class="field-label">Fecha Entrega:</div>
              <div class="field-value">${formatDate(data.fechaFin)}</div>
            </div>
            <div class="field">
              <div class="field-label">Duración:</div>
              <div class="field-value">${calculateDays(data.fechaInicio, data.fechaFin)} días</div>
            </div>
          </div>

          ${data.imagenVehiculo
        ? `<div class="vehicle-image">
                   <img src="${data.imagenVehiculo}" alt="${data.vehiculo}">
                 </div>`
        : ''}

          <div class="total">
            <div class="total-label">MONTO TOTAL</div>
            <div class="total-amount">$${data.total.toFixed(2)}</div>
          </div>
        </div>

        <div class="footer">
          <p><strong style="color: #f3b923;">Quitus Rent a Car</strong></p>
          <p>Este mensaje fue enviado automáticamente desde el sistema de reservas.</p>
        </div>
      </div>
    </body>
    </html>
  `;
    try {
        await email_1.default.sendEmail({
            to: 'info@alquilerautosquitoecuador.com',
            cc: ['nazcar_rent_a_car@hotmail.com', 'aluna@wappiad.com', 'gerencia@nazcar-rentacar.com'],
            subject: `🚗 Nueva Reserva #${data.numeroReserva} - ${data.vehiculo}`,
            html: htmlContent,
        });
        console.log(`✅ Email de administrador de reserva enviado`);
    }
    catch (error) {
        console.error(`❌ Error al enviar email de administrador de reserva:`, error);
        throw error;
    }
}
// Helper functions
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });
}
function calculateDays(startDate, endDate) {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
}
exports.default = controller;
