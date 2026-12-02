/**
 * Configuración centralizada de datos de contacto de Chef Franko Salgado.
 *
 * ÚNICA fuente de verdad para:
 * - el número de WhatsApp (CHEF_WHATSAPP_NUMBER) y su mensaje base,
 * - el correo de contacto (CONTACT_EMAIL),
 * - el enlace de Villa Provisions (PROVISIONS_URL).
 * Ningún componente debe hardcodear wa.me, un mailto ni el enlace de
 * Provisions: todos importan desde aquí (o desde lib/leadFallback, que
 * re-exporta estas mismas constantes).
 */

// Email temporal de contacto hasta confirmar la dirección del dominio.
export const CONTACT_EMAIL = 'frankocheff99@gmail.com';

// Número de WhatsApp en formato internacional sin "+": 52 + 10 dígitos.
// TODOS los enlaces wa.me del sitio deben construirse desde aquí.
export const CHEF_WHATSAPP_NUMBER = '523221606843';

// Mensaje base que abre WhatsApp cuando el visitante no viene de un menú
// o formulario concreto.
export const WHATSAPP_DEFAULT_MESSAGE =
  'Hola Chef Franko, quisiera información para una experiencia de chef privado.';

// Precios publicados en USD y tipo de cambio de referencia editable.
export const FX_MXN_PER_USD = 18;
export const TIER_PRICES_USD = { essential: 95, signature: 120, chefsTable: 145 } as const;
export const MINIMUM_PER_SERVICE_USD = 500;
export const ROMANTIC_DINNER_PRICE_USD = 320;

// Villa Provisions (app propia en GitHub Pages, por ahora).
// TODO: cambiar a un subdominio propio (p. ej. provisions.chef4youbyfranko.com)
// cuando Franko lo tenga listo. Solo hay que tocar esta constante.
export const PROVISIONS_URL = 'https://ratauille.github.io/at-marketplace/';

export const contactConfig = {
  // Correo de contacto oficial.
  // Se puede sobreescribir con la variable de entorno VITE_CONTACT_EMAIL.
  email: ((typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_CONTACT_EMAIL) || CONTACT_EMAIL).trim(),

  // Enlace oficial de PayPal (destinado a las instrucciones de anticipo tras confirmar disponibilidad)
  paypalMeUrl: 'https://paypal.me/frankosalgado?locale.x=es_XC&country.x=MX',

  // Marketplace de provisiones para villas (ver PROVISIONS_URL).
  // El cliente pide, Franko lleva y el pago es en persona (tarjeta o efectivo).
  marketplaceUrl: PROVISIONS_URL,

  // Teléfono y WhatsApp oficiales
  phoneDisplay: '+52 322 160 6843',
  phoneClean: '+523221606843',
  whatsappNumber: CHEF_WHATSAPP_NUMBER,
  whatsappUrl: `https://wa.me/${CHEF_WHATSAPP_NUMBER}`,
  whatsappDefaultMessage: WHATSAPP_DEFAULT_MESSAGE,

  // Cobertura de servicio
  locationCoverage: 'Puerto Vallarta · Punta Mita · Nuevo Nayarit',
};
