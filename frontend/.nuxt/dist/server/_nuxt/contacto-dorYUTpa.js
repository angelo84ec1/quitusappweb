import { defineComponent, ref, unref, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrInterpolate, ssrRenderAttr, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual } from "vue/server-renderer";
import "/root/quitus/frontbackquitus/frontend/node_modules/hookable/dist/index.mjs";
import { u as useHead, b as useLanguage, d as useToast } from "../server.mjs";
import { u as useApi } from "./useApi-C3_kFRo3.js";
import "/root/quitus/frontbackquitus/frontend/node_modules/ofetch/dist/node.mjs";
import "#internal/nuxt/paths";
import "/root/quitus/frontbackquitus/frontend/node_modules/unctx/dist/index.mjs";
import "/root/quitus/frontbackquitus/frontend/node_modules/h3/dist/index.mjs";
import "vue-router";
import "/root/quitus/frontbackquitus/frontend/node_modules/defu/dist/defu.mjs";
import "/root/quitus/frontbackquitus/frontend/node_modules/ufo/dist/index.mjs";
import "/root/quitus/frontbackquitus/frontend/node_modules/@unhead/vue/dist/index.mjs";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "contacto",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: "Contactanos - Quitus Rent a Car"
    });
    const { currentLanguage, t } = useLanguage();
    useApi();
    useToast();
    const loading = ref(false);
    const error = ref("");
    const success = ref(false);
    const formData = ref({
      nombre: "",
      email: "",
      telefono: "",
      asunto: "",
      mensaje: "",
      aceptaPrivacidad: false,
      tipoLead: "formulario",
      whatsapp: false
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(_attrs)}><div class="bg-primary dark:bg-slate-900 py-12"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><h1 class="text-4xl font-bold text-white mb-4">${ssrInterpolate(unref(t)("contact.title"))}</h1><p class="text-xl text-slate-200">${ssrInterpolate(unref(t)("contact.subtitle"))}</p></div></div><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20"><div class="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-20"><div class="lg:col-span-1"><div class="space-y-8"><div class="flex gap-4"><div class="flex-shrink-0"><div class="flex items-center justify-center h-12 w-12 rounded-md bg-brand-yellow text-primary"><svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg></div></div><div><h3 class="text-lg font-bold text-primary dark:text-white">Email</h3><p class="text-slate-600 dark:text-slate-400">info@alquilerautosquitoecuador.com</p></div></div><div class="flex gap-4"><div class="flex-shrink-0"><div class="flex items-center justify-center h-12 w-12 rounded-md bg-brand-yellow text-primary"><svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg></div></div><div><h3 class="text-lg font-bold text-primary dark:text-white">${ssrInterpolate(unref(t)("contact.phone"))}</h3><p class="text-slate-600 dark:text-slate-400">+593-6041021</p><p class="text-slate-600 dark:text-slate-400">+5939-95367987</p></div></div><div class="flex gap-4"><div class="flex-shrink-0"><div class="flex items-center justify-center h-12 w-12 rounded-md bg-brand-yellow text-primary"><svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg></div></div><div><h3 class="text-lg font-bold text-primary dark:text-white">${ssrInterpolate(unref(t)("contact.location"))}</h3><p class="text-slate-600 dark:text-slate-400">Quito, Ecuador</p><p class="text-slate-600 dark:text-slate-400">Amazonas N49-179 y Juan Holguín, frente al parque Bicentenario</p></div></div><div class="flex gap-4"><div class="flex-shrink-0"><div class="flex items-center justify-center h-12 w-12 rounded-md bg-brand-yellow text-primary"><svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 2m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg></div></div><div><h3 class="text-lg font-bold text-primary dark:text-white">${ssrInterpolate(unref(t)("contact.hours"))}</h3><p class="text-slate-600 dark:text-slate-400">Lun - Vie: 08:00 - 18:00</p><p class="text-slate-600 dark:text-slate-400">Sab: 09:00 - 14:00</p></div></div></div></div><div class="lg:col-span-2"><div class="bg-surface-light dark:bg-surface-dark rounded-xl p-8 shadow-lg">`);
      if (unref(success)) {
        _push(`<div class="mb-6 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 text-green-700 dark:text-green-200 px-4 py-3 rounded-lg text-sm">${ssrInterpolate(unref(t)("contact.success_message"))}</div>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(error)) {
        _push(`<div class="mb-6 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-200 px-4 py-3 rounded-lg text-sm">${ssrInterpolate(unref(error))}</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<form class="space-y-6"><div class="grid grid-cols-1 md:grid-cols-2 gap-4"><div><label class="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2" for="nombre">${ssrInterpolate(unref(t)("contact.name_label"))}</label><input${ssrRenderAttr("value", unref(formData).nombre)} class="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-sm focus:border-brand-yellow focus:ring-brand-yellow px-4 py-3 font-medium" id="nombre"${ssrRenderAttr("placeholder", unref(t)("contact.name_placeholder"))} required type="text"></div><div><label class="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2" for="email">${ssrInterpolate(unref(t)("contact.email_label"))}</label><input${ssrRenderAttr("value", unref(formData).email)} class="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-sm focus:border-brand-yellow focus:ring-brand-yellow px-4 py-3 font-medium" id="email"${ssrRenderAttr("placeholder", unref(t)("contact.email_placeholder"))} required type="email"></div></div><div><label class="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2" for="telefono">${ssrInterpolate(unref(t)("contact.phone_label"))}</label><input${ssrRenderAttr("value", unref(formData).telefono)} class="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-sm focus:border-brand-yellow focus:ring-brand-yellow px-4 py-3 font-medium" id="telefono"${ssrRenderAttr("placeholder", unref(t)("contact.phone_placeholder"))} type="tel"></div><div><label class="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2" for="asunto">${ssrInterpolate(unref(t)("contact.subject_label"))}</label><select class="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-sm focus:border-brand-yellow focus:ring-brand-yellow px-4 py-3 font-medium" id="asunto" required><option value=""${ssrIncludeBooleanAttr(Array.isArray(unref(formData).asunto) ? ssrLooseContain(unref(formData).asunto, "") : ssrLooseEqual(unref(formData).asunto, "")) ? " selected" : ""}>${ssrInterpolate(unref(t)("contact.subject_placeholder"))}</option><option value="Consulta General"${ssrIncludeBooleanAttr(Array.isArray(unref(formData).asunto) ? ssrLooseContain(unref(formData).asunto, "Consulta General") : ssrLooseEqual(unref(formData).asunto, "Consulta General")) ? " selected" : ""}>${ssrInterpolate(unref(currentLanguage) === "es" ? "Consulta General" : unref(t)("contact.subject_general"))}</option><option value="Problemas con Reserva"${ssrIncludeBooleanAttr(Array.isArray(unref(formData).asunto) ? ssrLooseContain(unref(formData).asunto, "Problemas con Reserva") : ssrLooseEqual(unref(formData).asunto, "Problemas con Reserva")) ? " selected" : ""}>${ssrInterpolate(unref(currentLanguage) === "es" ? "Problemas con Reserva" : unref(t)("contact.subject_booking"))}</option><option value="Soporte Técnico"${ssrIncludeBooleanAttr(Array.isArray(unref(formData).asunto) ? ssrLooseContain(unref(formData).asunto, "Soporte Técnico") : ssrLooseEqual(unref(formData).asunto, "Soporte Técnico")) ? " selected" : ""}>${ssrInterpolate(unref(currentLanguage) === "es" ? "Soporte Técnico" : unref(t)("contact.subject_support"))}</option><option value="Sugerencias"${ssrIncludeBooleanAttr(Array.isArray(unref(formData).asunto) ? ssrLooseContain(unref(formData).asunto, "Sugerencias") : ssrLooseEqual(unref(formData).asunto, "Sugerencias")) ? " selected" : ""}>${ssrInterpolate(unref(currentLanguage) === "es" ? "Sugerencias" : unref(t)("contact.subject_suggestions"))}</option><option value="Reclamo"${ssrIncludeBooleanAttr(Array.isArray(unref(formData).asunto) ? ssrLooseContain(unref(formData).asunto, "Reclamo") : ssrLooseEqual(unref(formData).asunto, "Reclamo")) ? " selected" : ""}>${ssrInterpolate(unref(currentLanguage) === "es" ? "Reclamo" : unref(t)("contact.subject_complaint"))}</option><option value="Asociación Empresarial"${ssrIncludeBooleanAttr(Array.isArray(unref(formData).asunto) ? ssrLooseContain(unref(formData).asunto, "Asociación Empresarial") : ssrLooseEqual(unref(formData).asunto, "Asociación Empresarial")) ? " selected" : ""}>${ssrInterpolate(unref(currentLanguage) === "es" ? "Asociación Empresarial" : unref(t)("contact.subject_partnership"))}</option></select></div><div><label class="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2" for="mensaje">${ssrInterpolate(unref(t)("contact.message_label"))}</label><textarea class="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-sm focus:border-brand-yellow focus:ring-brand-yellow px-4 py-3 font-medium h-32 resize-none" id="mensaje"${ssrRenderAttr("placeholder", unref(t)("contact.message_placeholder"))} required>${ssrInterpolate(unref(formData).mensaje)}</textarea></div><div class="flex items-start gap-2"><input${ssrIncludeBooleanAttr(Array.isArray(unref(formData).aceptaPrivacidad) ? ssrLooseContain(unref(formData).aceptaPrivacidad, null) : unref(formData).aceptaPrivacidad) ? " checked" : ""} id="privacidad" type="checkbox" class="rounded mt-1" required><label class="text-sm text-slate-700 dark:text-slate-300" for="privacidad">${ssrInterpolate(unref(t)("contact.privacy_accept"))} <a href="#" class="text-brand-yellow font-bold hover:underline">${ssrInterpolate(unref(t)("contact.privacy_policy"))}</a></label></div><button${ssrIncludeBooleanAttr(unref(loading)) ? " disabled" : ""} class="w-full bg-brand-yellow hover:bg-yellow-300 disabled:bg-yellow-200 text-primary px-6 py-3 rounded-lg font-bold transition shadow-md hover:shadow-lg disabled:cursor-not-allowed" type="submit">`);
      if (unref(loading)) {
        _push(`<span class="flex items-center justify-center gap-2"><svg class="w-5 h-5 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg> ${ssrInterpolate(unref(t)("contact.sending"))}</span>`);
      } else {
        _push(`<span>${ssrInterpolate(unref(t)("contact.submit_button"))}</span>`);
      }
      _push(`</button></form></div></div></div></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/contacto.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=contacto-dorYUTpa.js.map
