import { defineComponent, ref, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderList, ssrRenderClass, ssrInterpolate, ssrRenderAttr } from 'vue/server-renderer';
import { u as useHead } from './server.mjs';
import '../nitro/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'unhead/server';
import 'devalue';
import 'unhead/utils';
import 'unhead/plugins';
import 'vue-router';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "perfil",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: "Mi Perfil - Quitus"
    });
    const activeTab = ref("Informaci\xF3n");
    const success = ref(false);
    const tabs = ["Informaci\xF3n", "Contrase\xF1a", "Seguridad"];
    const perfil = ref({
      nombre: "Juan",
      apellido: "P\xE9rez",
      email: "juan@example.com",
      telefono: "+593 9 99999999",
      tipo_documento: "C\xE9dula",
      numero_documento: "1234567890",
      direccion: "Calle Principal 123",
      ciudad: "Quito",
      pais: "Ecuador",
      numero_licencia: "E1234567",
      vigencia_licencia: "2025-12-31"
    });
    const cambioPassword = ref({
      actual: "",
      nueva: "",
      confirmar: ""
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen bg-background-light dark:bg-background-dark" }, _attrs))}><div class="bg-primary dark:bg-slate-900 text-white p-6"><div class="max-w-7xl mx-auto"><h1 class="text-3xl font-bold">Mi Perfil</h1><p class="text-slate-300">Gestiona tu informaci\xF3n personal</p></div></div><div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12"><div class="flex gap-4 mb-8 border-b border-slate-200 dark:border-slate-700"><!--[-->`);
      ssrRenderList(tabs, (tab) => {
        _push(`<button class="${ssrRenderClass([
          "px-6 py-3 font-semibold transition border-b-2",
          unref(activeTab) === tab ? "border-brand-yellow text-primary dark:text-brand-yellow" : "border-transparent text-slate-600 dark:text-slate-400 hover:text-primary"
        ])}">${ssrInterpolate(tab)}</button>`);
      });
      _push(`<!--]--></div>`);
      if (unref(activeTab) === "Informaci\xF3n") {
        _push(`<div class="space-y-6">`);
        if (unref(success)) {
          _push(`<div class="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 text-green-700 dark:text-green-200 px-4 py-3 rounded-lg text-sm"> \xA1Cambios guardados exitosamente! </div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<div class="bg-surface-light dark:bg-surface-dark rounded-xl shadow-lg p-8"><h2 class="text-2xl font-bold text-primary dark:text-white mb-6">Datos Personales</h2><form class="space-y-6"><div class="grid grid-cols-1 md:grid-cols-2 gap-4"><div><label class="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Nombre</label><input${ssrRenderAttr("value", unref(perfil).nombre)} class="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-sm focus:border-brand-yellow focus:ring-brand-yellow px-4 py-3 font-medium" type="text"></div><div><label class="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Apellido</label><input${ssrRenderAttr("value", unref(perfil).apellido)} class="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-sm focus:border-brand-yellow focus:ring-brand-yellow px-4 py-3 font-medium" type="text"></div></div><div class="grid grid-cols-1 md:grid-cols-2 gap-4"><div><label class="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Email</label><input${ssrRenderAttr("value", unref(perfil).email)} class="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-sm focus:border-brand-yellow focus:ring-brand-yellow px-4 py-3 font-medium" type="email"></div><div><label class="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Tel\xE9fono</label><input${ssrRenderAttr("value", unref(perfil).telefono)} class="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-sm focus:border-brand-yellow focus:ring-brand-yellow px-4 py-3 font-medium" type="tel"></div></div><div class="grid grid-cols-1 md:grid-cols-2 gap-4"><div><label class="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Tipo de Documento</label><input${ssrRenderAttr("value", unref(perfil).tipo_documento)} disabled class="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-sm px-4 py-3 font-medium opacity-50" type="text"></div><div><label class="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">N\xFAmero de Documento</label><input${ssrRenderAttr("value", unref(perfil).numero_documento)} disabled class="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-sm px-4 py-3 font-medium opacity-50" type="text"></div></div><div><label class="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Direcci\xF3n</label><input${ssrRenderAttr("value", unref(perfil).direccion)} class="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-sm focus:border-brand-yellow focus:ring-brand-yellow px-4 py-3 font-medium" type="text"></div><div class="grid grid-cols-1 md:grid-cols-2 gap-4"><div><label class="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Ciudad</label><input${ssrRenderAttr("value", unref(perfil).ciudad)} class="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-sm focus:border-brand-yellow focus:ring-brand-yellow px-4 py-3 font-medium" type="text"></div><div><label class="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Pa\xEDs</label><input${ssrRenderAttr("value", unref(perfil).pais)} class="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-sm focus:border-brand-yellow focus:ring-brand-yellow px-4 py-3 font-medium" type="text"></div></div><div class="grid grid-cols-1 md:grid-cols-2 gap-4"><div><label class="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">N\xFAmero de Licencia</label><input${ssrRenderAttr("value", unref(perfil).numero_licencia)} class="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-sm focus:border-brand-yellow focus:ring-brand-yellow px-4 py-3 font-medium" type="text"></div><div><label class="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Vigencia de Licencia</label><input${ssrRenderAttr("value", unref(perfil).vigencia_licencia)} class="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-sm focus:border-brand-yellow focus:ring-brand-yellow px-4 py-3 font-medium" type="date"></div></div><button type="submit" class="w-full bg-brand-yellow hover:bg-yellow-300 text-primary px-6 py-3 rounded-lg font-bold transition shadow-md hover:shadow-lg"> Guardar Cambios </button></form></div></div>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(activeTab) === "Contrase\xF1a") {
        _push(`<div class="bg-surface-light dark:bg-surface-dark rounded-xl shadow-lg p-8"><h2 class="text-2xl font-bold text-primary dark:text-white mb-6">Cambiar Contrase\xF1a</h2><form class="space-y-6 max-w-md"><div><label class="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Contrase\xF1a Actual</label><input${ssrRenderAttr("value", unref(cambioPassword).actual)} class="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-sm focus:border-brand-yellow focus:ring-brand-yellow px-4 py-3 font-medium" type="password"></div><div><label class="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Nueva Contrase\xF1a</label><input${ssrRenderAttr("value", unref(cambioPassword).nueva)} class="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-sm focus:border-brand-yellow focus:ring-brand-yellow px-4 py-3 font-medium" type="password"></div><div><label class="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Confirmar Contrase\xF1a</label><input${ssrRenderAttr("value", unref(cambioPassword).confirmar)} class="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-sm focus:border-brand-yellow focus:ring-brand-yellow px-4 py-3 font-medium" type="password"></div><button type="submit" class="w-full bg-brand-yellow hover:bg-yellow-300 text-primary px-6 py-3 rounded-lg font-bold transition shadow-md hover:shadow-lg"> Cambiar Contrase\xF1a </button></form></div>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(activeTab) === "Seguridad") {
        _push(`<div class="space-y-6"><div class="bg-surface-light dark:bg-surface-dark rounded-xl shadow-lg p-8"><h2 class="text-2xl font-bold text-primary dark:text-white mb-6">Sesiones Activas</h2><div class="space-y-4"><div class="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-700 rounded-lg"><div><p class="font-semibold text-slate-900 dark:text-white">Sesi\xF3n Actual</p><p class="text-sm text-slate-600 dark:text-slate-400">Chrome en macOS</p></div><span class="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 px-3 py-1 rounded-full text-xs font-bold"> Activa </span></div></div></div><div class="bg-surface-light dark:bg-surface-dark rounded-xl shadow-lg p-8"><h2 class="text-2xl font-bold text-primary dark:text-white mb-6">Zona de Peligro</h2><button class="px-6 py-3 bg-red-500 hover:bg-red-600 text-white rounded-lg font-bold transition"> Eliminar Mi Cuenta </button></div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/dashboard/perfil.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=perfil-rXArJjD2.mjs.map
