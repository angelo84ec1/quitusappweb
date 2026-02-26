import { f as useRoute, a as __nuxt_component_0 } from "../server.mjs";
import { defineComponent, ref, computed, mergeProps, withCtx, createVNode, createTextVNode, unref, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual, ssrRenderAttr, ssrRenderClass, ssrRenderList } from "vue/server-renderer";
import "/root/quitus/frontbackquitus/frontend/node_modules/hookable/dist/index.mjs";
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
  __name: "contactos",
  __ssrInlineRender: true,
  setup(__props) {
    useApi();
    useRoute();
    const activeTab = ref("formulario");
    const filterPeriod = ref("day");
    const filterLeadType = ref("");
    const filterFromDate = ref("");
    const filterToDate = ref("");
    const loading = ref(false);
    const error = ref("");
    const allLeads = ref([]);
    const filteredFormularioLeads = computed(() => {
      return allLeads.value.filter((lead) => {
        if (lead.whatsapp !== false) return false;
        const leadDate = new Date(lead.createdAt);
        const leadDateOnly = new Date(leadDate.getFullYear(), leadDate.getMonth(), leadDate.getDate());
        if (filterFromDate.value) {
          const fromDate = new Date(filterFromDate.value);
          if (leadDateOnly < fromDate) return false;
        }
        if (filterToDate.value) {
          const toDate = new Date(filterToDate.value);
          toDate.setDate(toDate.getDate() + 1);
          if (leadDateOnly >= toDate) return false;
        }
        return true;
      });
    });
    const filteredWhatsappLeads = computed(() => {
      return allLeads.value.filter((lead) => {
        if (lead.whatsapp !== true) return false;
        const leadDate = new Date(lead.createdAt);
        const leadDateOnly = new Date(leadDate.getFullYear(), leadDate.getMonth(), leadDate.getDate());
        if (filterFromDate.value) {
          const fromDate = new Date(filterFromDate.value);
          if (leadDateOnly < fromDate) return false;
        }
        if (filterToDate.value) {
          const toDate = new Date(filterToDate.value);
          toDate.setDate(toDate.getDate() + 1);
          if (leadDateOnly >= toDate) return false;
        }
        return true;
      });
    });
    const dashboardMetrics = computed(() => {
      const filtered = allLeads.value.filter((lead) => {
        const leadDate = new Date(lead.createdAt);
        const leadDateOnly = new Date(leadDate.getFullYear(), leadDate.getMonth(), leadDate.getDate());
        if (filterFromDate.value) {
          const fromDate = new Date(filterFromDate.value);
          if (leadDateOnly < fromDate) return false;
        }
        if (filterToDate.value) {
          const toDate = new Date(filterToDate.value);
          toDate.setDate(toDate.getDate() + 1);
          if (leadDateOnly >= toDate) return false;
        }
        return true;
      });
      return {
        totalLeads: filtered.length,
        formularioLeads: filtered.filter((l) => l.whatsapp === false).length,
        whatsappLeads: filtered.filter((l) => l.whatsapp === true).length
      };
    });
    const percentageConversion = computed(() => {
      const total = dashboardMetrics.value.totalLeads;
      if (total === 0) return 0;
      return Math.round(dashboardMetrics.value.whatsappLeads / total * 100);
    });
    const formatDate = (dateString) => {
      if (!dateString) return "-";
      return new Date(dateString).toLocaleDateString("es-ES", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      });
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen bg-background-light dark:bg-background-dark flex flex-col" }, _attrs))}><header class="sticky top-0 z-50 bg-white dark:bg-surface-dark border-b border-border-light dark:border-slate-800 shadow-sm"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4"><div class="flex items-center justify-between"><h1 class="text-3xl font-bold text-primary dark:text-brand-yellow">Gestión de Contactos</h1><button class="px-4 py-2 rounded-lg bg-red-500 hover:bg-red-600 text-white font-medium transition-colors"> Cerrar Sesión </button></div></div></header><nav class="bg-white dark:bg-surface-dark border-b border-border-light dark:border-slate-800"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="flex gap-8">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/admin",
        class: ["px-4 py-4 border-b-2 font-medium transition-colors", _ctx.$route.path === "/admin" ? "border-primary text-primary" : "border-transparent text-text-muted hover:text-text-main"]
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span class="material-icons inline mr-2 text-sm"${_scopeId}>dashboard</span> Dashboard `);
          } else {
            return [
              createVNode("span", { class: "material-icons inline mr-2 text-sm" }, "dashboard"),
              createTextVNode(" Dashboard ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/admin/contactos",
        class: "px-4 py-4 border-b-2 font-medium transition-colors border-primary text-primary"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span class="material-icons inline mr-2 text-sm"${_scopeId}>mail</span> Contactos `);
          } else {
            return [
              createVNode("span", { class: "material-icons inline mr-2 text-sm" }, "mail"),
              createTextVNode(" Contactos ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div></nav><main class="flex-1 overflow-y-auto"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">`);
      if (unref(loading)) {
        _push(`<div class="text-center py-12"><div class="inline-block"><svg class="w-12 h-12 animate-spin text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg></div><p class="mt-4 text-text-muted dark:text-slate-400">Cargando datos...</p></div>`);
      } else if (unref(error)) {
        _push(`<div class="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4 text-red-700 dark:text-red-200">${ssrInterpolate(unref(error))}</div>`);
      } else {
        _push(`<!--[--><div class="mb-12"><h2 class="text-2xl font-bold text-text-main dark:text-white mb-6">Dashboard de Leads</h2><div class="bg-white dark:bg-surface-dark rounded-lg shadow-sm border border-border-light dark:border-slate-800 p-6 mb-6"><div class="grid grid-cols-1 md:grid-cols-4 gap-4"><div class="flex flex-col gap-2"><label class="text-sm font-medium text-text-main dark:text-slate-300">Período</label><select class="rounded-lg border border-border-light dark:border-slate-700 bg-white dark:bg-background-dark px-3 py-2 text-text-main dark:text-white focus:border-primary focus:ring-primary"><option value="day"${ssrIncludeBooleanAttr(Array.isArray(unref(filterPeriod)) ? ssrLooseContain(unref(filterPeriod), "day") : ssrLooseEqual(unref(filterPeriod), "day")) ? " selected" : ""}>Día</option><option value="week"${ssrIncludeBooleanAttr(Array.isArray(unref(filterPeriod)) ? ssrLooseContain(unref(filterPeriod), "week") : ssrLooseEqual(unref(filterPeriod), "week")) ? " selected" : ""}>Semana</option><option value="month"${ssrIncludeBooleanAttr(Array.isArray(unref(filterPeriod)) ? ssrLooseContain(unref(filterPeriod), "month") : ssrLooseEqual(unref(filterPeriod), "month")) ? " selected" : ""}>Mes</option><option value="year"${ssrIncludeBooleanAttr(Array.isArray(unref(filterPeriod)) ? ssrLooseContain(unref(filterPeriod), "year") : ssrLooseEqual(unref(filterPeriod), "year")) ? " selected" : ""}>Año</option></select></div><div class="flex flex-col gap-2"><label class="text-sm font-medium text-text-main dark:text-slate-300">Tipo de Lead</label><select class="rounded-lg border border-border-light dark:border-slate-700 bg-white dark:bg-background-dark px-3 py-2 text-text-main dark:text-white focus:border-primary focus:ring-primary"><option value=""${ssrIncludeBooleanAttr(Array.isArray(unref(filterLeadType)) ? ssrLooseContain(unref(filterLeadType), "") : ssrLooseEqual(unref(filterLeadType), "")) ? " selected" : ""}>Todos</option><option value="whatsapp"${ssrIncludeBooleanAttr(Array.isArray(unref(filterLeadType)) ? ssrLooseContain(unref(filterLeadType), "whatsapp") : ssrLooseEqual(unref(filterLeadType), "whatsapp")) ? " selected" : ""}>WhatsApp</option><option value="formulario"${ssrIncludeBooleanAttr(Array.isArray(unref(filterLeadType)) ? ssrLooseContain(unref(filterLeadType), "formulario") : ssrLooseEqual(unref(filterLeadType), "formulario")) ? " selected" : ""}>Formulario</option></select></div><div class="flex flex-col gap-2"><label class="text-sm font-medium text-text-main dark:text-slate-300">Desde</label><input${ssrRenderAttr("value", unref(filterFromDate))} type="date" class="rounded-lg border border-border-light dark:border-slate-700 bg-white dark:bg-background-dark px-3 py-2 text-text-main dark:text-white focus:border-primary focus:ring-primary"></div><div class="flex flex-col gap-2"><label class="text-sm font-medium text-text-main dark:text-slate-300">Hasta</label><input${ssrRenderAttr("value", unref(filterToDate))} type="date" class="rounded-lg border border-border-light dark:border-slate-700 bg-white dark:bg-background-dark px-3 py-2 text-text-main dark:text-white focus:border-primary focus:ring-primary"></div></div></div><div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"><div class="bg-white dark:bg-surface-dark rounded-lg shadow-sm border border-border-light dark:border-slate-800 p-6"><div class="flex items-center justify-between"><div><p class="text-text-muted dark:text-slate-400 text-sm font-medium">Total Leads</p><p class="text-3xl font-bold text-text-main dark:text-white mt-2">${ssrInterpolate(unref(dashboardMetrics).totalLeads)}</p></div><span class="material-icons text-4xl text-primary opacity-20">mail</span></div></div><div class="bg-white dark:bg-surface-dark rounded-lg shadow-sm border border-border-light dark:border-slate-800 p-6"><div class="flex items-center justify-between"><div><p class="text-text-muted dark:text-slate-400 text-sm font-medium">Leads WhatsApp</p><p class="text-3xl font-bold text-text-main dark:text-white mt-2">${ssrInterpolate(unref(dashboardMetrics).whatsappLeads)}</p></div><span class="material-icons text-4xl text-green-500 opacity-20">chat</span></div></div><div class="bg-white dark:bg-surface-dark rounded-lg shadow-sm border border-border-light dark:border-slate-800 p-6"><div class="flex items-center justify-between"><div><p class="text-text-muted dark:text-slate-400 text-sm font-medium">Leads Formulario</p><p class="text-3xl font-bold text-text-main dark:text-white mt-2">${ssrInterpolate(unref(dashboardMetrics).formularioLeads)}</p></div><span class="material-icons text-4xl text-blue-500 opacity-20">form</span></div></div><div class="bg-white dark:bg-surface-dark rounded-lg shadow-sm border border-border-light dark:border-slate-800 p-6"><div class="flex items-center justify-between"><div><p class="text-text-muted dark:text-slate-400 text-sm font-medium">Porcentaje</p><p class="text-3xl font-bold text-text-main dark:text-white mt-2">${ssrInterpolate(unref(percentageConversion))}%</p></div><span class="material-icons text-4xl text-orange-500 opacity-20">trending_up</span></div></div></div></div><div class="bg-white dark:bg-surface-dark rounded-lg shadow-sm border border-border-light dark:border-slate-800 overflow-hidden"><div class="flex border-b border-border-light dark:border-slate-700"><button class="${ssrRenderClass([
          "flex-1 px-6 py-4 font-medium transition-colors border-b-2",
          unref(activeTab) === "formulario" ? "border-primary text-primary dark:text-brand-yellow" : "border-transparent text-text-muted hover:text-text-main"
        ])}"><span class="material-icons inline mr-2 text-sm">form</span> Formulario </button><button class="${ssrRenderClass([
          "flex-1 px-6 py-4 font-medium transition-colors border-b-2",
          unref(activeTab) === "whatsapp" ? "border-primary text-primary dark:text-brand-yellow" : "border-transparent text-text-muted hover:text-text-main"
        ])}"><span class="material-icons inline mr-2 text-sm">chat</span> WhatsApp </button></div><div class="overflow-x-auto">`);
        if (unref(activeTab) === "formulario") {
          _push(`<div class="p-6">`);
          if (unref(filteredFormularioLeads).length === 0) {
            _push(`<div class="text-center py-12"><p class="text-text-muted dark:text-slate-400">No hay leads de formulario en este período</p></div>`);
          } else {
            _push(`<table class="w-full text-left border-collapse"><thead class="bg-slate-50 dark:bg-slate-800 border-b border-border-light dark:border-slate-700"><tr><th class="px-6 py-4 text-xs font-bold uppercase text-slate-500 dark:text-slate-400">Fecha</th><th class="px-6 py-4 text-xs font-bold uppercase text-slate-500 dark:text-slate-400">Nombre</th><th class="px-6 py-4 text-xs font-bold uppercase text-slate-500 dark:text-slate-400">Email</th><th class="px-6 py-4 text-xs font-bold uppercase text-slate-500 dark:text-slate-400">Teléfono</th><th class="px-6 py-4 text-xs font-bold uppercase text-slate-500 dark:text-slate-400">Asunto</th><th class="px-6 py-4 text-xs font-bold uppercase text-slate-500 dark:text-slate-400">Mensaje</th><th class="px-6 py-4 text-xs font-bold uppercase text-slate-500 dark:text-slate-400">Origen</th></tr></thead><tbody class="divide-y divide-border-light dark:divide-slate-700"><!--[-->`);
            ssrRenderList(unref(filteredFormularioLeads), (lead) => {
              _push(`<tr class="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"><td class="px-6 py-4 text-sm text-text-main dark:text-white">${ssrInterpolate(formatDate(lead.createdAt))}</td><td class="px-6 py-4 text-sm text-text-main dark:text-white font-medium">${ssrInterpolate(lead.nombre)}</td><td class="px-6 py-4 text-sm text-text-muted dark:text-slate-400">${ssrInterpolate(lead.email)}</td><td class="px-6 py-4 text-sm text-text-muted dark:text-slate-400">${ssrInterpolate(lead.telefono || "-")}</td><td class="px-6 py-4 text-sm text-text-muted dark:text-slate-400">${ssrInterpolate(lead.asunto)}</td><td class="px-6 py-4 text-sm text-text-muted dark:text-slate-400 max-w-md truncate">${ssrInterpolate(lead.mensaje)}</td><td class="px-6 py-4 text-sm"><span class="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs font-semibold"><span class="material-icons text-sm">form</span> Formulario </span></td></tr>`);
            });
            _push(`<!--]--></tbody></table>`);
          }
          _push(`</div>`);
        } else {
          _push(`<!---->`);
        }
        if (unref(activeTab) === "whatsapp") {
          _push(`<div class="p-6">`);
          if (unref(filteredWhatsappLeads).length === 0) {
            _push(`<div class="text-center py-12"><p class="text-text-muted dark:text-slate-400">No hay leads de WhatsApp en este período</p></div>`);
          } else {
            _push(`<table class="w-full text-left border-collapse"><thead class="bg-slate-50 dark:bg-slate-800 border-b border-border-light dark:border-slate-700"><tr><th class="px-6 py-4 text-xs font-bold uppercase text-slate-500 dark:text-slate-400">Fecha</th><th class="px-6 py-4 text-xs font-bold uppercase text-slate-500 dark:text-slate-400">Nombre</th><th class="px-6 py-4 text-xs font-bold uppercase text-slate-500 dark:text-slate-400">Email</th><th class="px-6 py-4 text-xs font-bold uppercase text-slate-500 dark:text-slate-400">Teléfono</th><th class="px-6 py-4 text-xs font-bold uppercase text-slate-500 dark:text-slate-400">Asunto</th><th class="px-6 py-4 text-xs font-bold uppercase text-slate-500 dark:text-slate-400">Mensaje</th><th class="px-6 py-4 text-xs font-bold uppercase text-slate-500 dark:text-slate-400">Origen</th></tr></thead><tbody class="divide-y divide-border-light dark:divide-slate-700"><!--[-->`);
            ssrRenderList(unref(filteredWhatsappLeads), (lead) => {
              _push(`<tr class="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"><td class="px-6 py-4 text-sm text-text-main dark:text-white">${ssrInterpolate(formatDate(lead.createdAt))}</td><td class="px-6 py-4 text-sm text-text-main dark:text-white font-medium">${ssrInterpolate(lead.nombre)}</td><td class="px-6 py-4 text-sm text-text-muted dark:text-slate-400">${ssrInterpolate(lead.email || "-")}</td><td class="px-6 py-4 text-sm text-text-muted dark:text-slate-400">${ssrInterpolate(lead.telefono || "-")}</td><td class="px-6 py-4 text-sm text-text-muted dark:text-slate-400">${ssrInterpolate(lead.asunto || "-")}</td><td class="px-6 py-4 text-sm text-text-muted dark:text-slate-400 max-w-md truncate">${ssrInterpolate(lead.mensaje)}</td><td class="px-6 py-4 text-sm"><span class="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 text-xs font-semibold"><span class="material-icons text-sm">whatsapp</span> WhatsApp </span></td></tr>`);
            });
            _push(`<!--]--></tbody></table>`);
          }
          _push(`</div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div></div><!--]-->`);
      }
      _push(`</div></main></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/contactos.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=contactos-D_C3M6AG.js.map
