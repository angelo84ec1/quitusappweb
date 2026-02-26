import { u as useHead, e as useRouter, a as __nuxt_component_0 } from "../server.mjs";
import { defineComponent, ref, mergeProps, withCtx, createVNode, createTextVNode, unref, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList } from "vue/server-renderer";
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
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: "Admin Dashboard - Quitus Rent a Car"
    });
    useRouter();
    useApi();
    const metrics = ref({
      totalReservations: 0,
      monthlyRevenue: 0,
      activeUsers: 0,
      pendingPayments: 0
    });
    const recentActivity = ref([]);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen bg-background-light dark:bg-background-dark" }, _attrs))}><header class="sticky top-0 z-50 bg-white dark:bg-surface-dark border-b border-border-light dark:border-slate-800 shadow-sm"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4"><div class="flex items-center justify-between"><h1 class="text-3xl font-bold text-primary dark:text-brand-yellow">Dashboard Admin</h1><button class="px-4 py-2 rounded-lg bg-red-500 hover:bg-red-600 text-white font-medium transition-colors"> Cerrar Sesión </button></div></div></header><nav class="bg-white dark:bg-surface-dark border-b border-border-light dark:border-slate-800"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="flex gap-8">`);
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
        to: "/admin/reservas",
        class: ["px-4 py-4 border-b-2 font-medium transition-colors", _ctx.$route.path.includes("reservas") ? "border-primary text-primary" : "border-transparent text-text-muted hover:text-text-main"]
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span class="material-icons inline mr-2 text-sm"${_scopeId}>event_note</span> Reservas `);
          } else {
            return [
              createVNode("span", { class: "material-icons inline mr-2 text-sm" }, "event_note"),
              createTextVNode(" Reservas ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/admin/usuarios",
        class: ["px-4 py-4 border-b-2 font-medium transition-colors", _ctx.$route.path.includes("usuarios") ? "border-primary text-primary" : "border-transparent text-text-muted hover:text-text-main"]
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span class="material-icons inline mr-2 text-sm"${_scopeId}>people</span> Usuarios `);
          } else {
            return [
              createVNode("span", { class: "material-icons inline mr-2 text-sm" }, "people"),
              createTextVNode(" Usuarios ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/admin/pagos",
        class: ["px-4 py-4 border-b-2 font-medium transition-colors", _ctx.$route.path.includes("pagos") ? "border-primary text-primary" : "border-transparent text-text-muted hover:text-text-main"]
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span class="material-icons inline mr-2 text-sm"${_scopeId}>payment</span> Pagos `);
          } else {
            return [
              createVNode("span", { class: "material-icons inline mr-2 text-sm" }, "payment"),
              createTextVNode(" Pagos ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/admin/vehiculos",
        class: ["px-4 py-4 border-b-2 font-medium transition-colors", _ctx.$route.path.includes("vehiculos") ? "border-primary text-primary" : "border-transparent text-text-muted hover:text-text-main"]
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span class="material-icons inline mr-2 text-sm"${_scopeId}>directions_car</span> Admin Flota `);
          } else {
            return [
              createVNode("span", { class: "material-icons inline mr-2 text-sm" }, "directions_car"),
              createTextVNode(" Admin Flota ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/admin/reportes",
        class: ["px-4 py-4 border-b-2 font-medium transition-colors", _ctx.$route.path.includes("reportes") ? "border-primary text-primary" : "border-transparent text-text-muted hover:text-text-main"]
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span class="material-icons inline mr-2 text-sm"${_scopeId}>analytics</span> Reportes `);
          } else {
            return [
              createVNode("span", { class: "material-icons inline mr-2 text-sm" }, "analytics"),
              createTextVNode(" Reportes ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/admin/contactos",
        class: ["px-4 py-4 border-b-2 font-medium transition-colors", _ctx.$route.path.includes("contactos") ? "border-primary text-primary" : "border-transparent text-text-muted hover:text-text-main"]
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
      _push(`</div></div></nav><main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"><div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12"><div class="bg-white dark:bg-surface-dark rounded-lg shadow p-6 border border-border-light dark:border-slate-800"><div class="flex items-center justify-between"><div><p class="text-text-muted dark:text-slate-400 text-sm font-medium">Total Reservas</p><p class="text-3xl font-bold text-text-main dark:text-white mt-2">${ssrInterpolate(unref(metrics).totalReservations)}</p></div><span class="material-icons text-4xl text-primary opacity-20">event_note</span></div></div><div class="bg-white dark:bg-surface-dark rounded-lg shadow p-6 border border-border-light dark:border-slate-800"><div class="flex items-center justify-between"><div><p class="text-text-muted dark:text-slate-400 text-sm font-medium">Ingresos (Mes)</p><p class="text-3xl font-bold text-text-main dark:text-white mt-2">$${ssrInterpolate(unref(metrics).monthlyRevenue.toFixed(2))}</p></div><span class="material-icons text-4xl text-primary opacity-20">trending_up</span></div></div><div class="bg-white dark:bg-surface-dark rounded-lg shadow p-6 border border-border-light dark:border-slate-800"><div class="flex items-center justify-between"><div><p class="text-text-muted dark:text-slate-400 text-sm font-medium">Usuarios Activos</p><p class="text-3xl font-bold text-text-main dark:text-white mt-2">${ssrInterpolate(unref(metrics).activeUsers)}</p></div><span class="material-icons text-4xl text-primary opacity-20">people</span></div></div><div class="bg-white dark:bg-surface-dark rounded-lg shadow p-6 border border-border-light dark:border-slate-800"><div class="flex items-center justify-between"><div><p class="text-text-muted dark:text-slate-400 text-sm font-medium">Pagos Pendientes</p><p class="text-3xl font-bold text-text-main dark:text-white mt-2">${ssrInterpolate(unref(metrics).pendingPayments)}</p></div><span class="material-icons text-4xl text-primary opacity-20">payment</span></div></div></div><div class="bg-white dark:bg-surface-dark rounded-lg shadow p-6 border border-border-light dark:border-slate-800"><h2 class="text-xl font-bold text-text-main dark:text-white mb-4">Acciones Rápidas</h2><div class="grid grid-cols-1 md:grid-cols-5 gap-4">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/admin/reservas",
        class: "p-4 rounded-lg border border-border-light dark:border-slate-700 hover:border-primary hover:bg-primary/5 transition-all text-center"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span class="material-icons text-3xl text-primary mx-auto mb-2 block"${_scopeId}>event_note</span><p class="font-medium text-text-main dark:text-white"${_scopeId}>Ver Reservas</p>`);
          } else {
            return [
              createVNode("span", { class: "material-icons text-3xl text-primary mx-auto mb-2 block" }, "event_note"),
              createVNode("p", { class: "font-medium text-text-main dark:text-white" }, "Ver Reservas")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/admin/usuarios",
        class: "p-4 rounded-lg border border-border-light dark:border-slate-700 hover:border-primary hover:bg-primary/5 transition-all text-center"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span class="material-icons text-3xl text-primary mx-auto mb-2 block"${_scopeId}>people</span><p class="font-medium text-text-main dark:text-white"${_scopeId}>Gestionar Usuarios</p>`);
          } else {
            return [
              createVNode("span", { class: "material-icons text-3xl text-primary mx-auto mb-2 block" }, "people"),
              createVNode("p", { class: "font-medium text-text-main dark:text-white" }, "Gestionar Usuarios")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/admin/pagos",
        class: "p-4 rounded-lg border border-border-light dark:border-slate-700 hover:border-primary hover:bg-primary/5 transition-all text-center"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span class="material-icons text-3xl text-primary mx-auto mb-2 block"${_scopeId}>payment</span><p class="font-medium text-text-main dark:text-white"${_scopeId}>Ver Pagos</p>`);
          } else {
            return [
              createVNode("span", { class: "material-icons text-3xl text-primary mx-auto mb-2 block" }, "payment"),
              createVNode("p", { class: "font-medium text-text-main dark:text-white" }, "Ver Pagos")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/admin/vehiculos",
        class: "p-4 rounded-lg border border-border-light dark:border-slate-700 hover:border-primary hover:bg-primary/5 transition-all text-center"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span class="material-icons text-3xl text-primary mx-auto mb-2 block"${_scopeId}>directions_car</span><p class="font-medium text-text-main dark:text-white"${_scopeId}>Admin Flota</p>`);
          } else {
            return [
              createVNode("span", { class: "material-icons text-3xl text-primary mx-auto mb-2 block" }, "directions_car"),
              createVNode("p", { class: "font-medium text-text-main dark:text-white" }, "Admin Flota")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<button class="p-4 rounded-lg border border-border-light dark:border-slate-700 hover:border-primary hover:bg-primary/5 transition-all text-center"><span class="material-icons text-3xl text-primary mx-auto mb-2 block">refresh</span><p class="font-medium text-text-main dark:text-white">Actualizar</p></button></div></div><div class="bg-white dark:bg-surface-dark rounded-lg shadow p-6 border border-border-light dark:border-slate-800 mt-6"><h2 class="text-xl font-bold text-text-main dark:text-white mb-4">Actividad Reciente</h2><div class="space-y-4"><!--[-->`);
      ssrRenderList(unref(recentActivity), (item) => {
        _push(`<div class="flex items-center gap-4 p-4 rounded-lg border border-border-light dark:border-slate-700"><span class="material-icons text-primary">${ssrInterpolate(item.icon)}</span><div class="flex-1"><p class="font-medium text-text-main dark:text-white">${ssrInterpolate(item.title)}</p><p class="text-sm text-text-muted dark:text-slate-400">${ssrInterpolate(item.description)}</p></div><span class="text-xs text-text-muted dark:text-slate-400">${ssrInterpolate(item.time)}</span></div>`);
      });
      _push(`<!--]--></div></div></main></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=index-DMoHPuZ4.js.map
