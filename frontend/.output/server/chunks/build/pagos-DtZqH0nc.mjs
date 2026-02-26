import { u as useHead, a as __nuxt_component_0 } from './server.mjs';
import { defineComponent, ref, computed, mergeProps, withCtx, createTextVNode, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual, ssrRenderAttr, ssrRenderList, ssrInterpolate, ssrRenderClass } from 'vue/server-renderer';
import { u as useApi } from './useApi-C3_kFRo3.mjs';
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
  __name: "pagos",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: "Gestionar Pagos - Admin"
    });
    useApi();
    const pagos = ref([]);
    const searchQuery = ref("");
    const filters = ref({
      status: "",
      method: ""
    });
    const filteredPayments = computed(() => {
      return pagos.value.filter((pago) => {
        const matchesSearch = pago.numero_pago.includes(searchQuery.value);
        const matchesStatus = !filters.value.status || pago.estado === filters.value.status;
        const matchesMethod = !filters.value.method || pago.metodo_pago === filters.value.method;
        return matchesSearch && matchesStatus && matchesMethod;
      });
    });
    const formatDate = (dateStr) => {
      if (!dateStr) return "";
      const date = new Date(dateStr);
      return date.toLocaleDateString("es-ES");
    };
    const getStatusClass = (status) => {
      const classes = {
        "Pendiente": "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",
        "Confirmado": "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
        "Fallido": "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400"
      };
      return classes[status] || "bg-gray-100 text-gray-800";
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen bg-background-light dark:bg-background-dark" }, _attrs))}><header class="sticky top-0 z-50 bg-white dark:bg-surface-dark border-b border-border-light dark:border-slate-800 shadow-sm"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4"><div class="flex items-center justify-between"><h1 class="text-3xl font-bold text-primary dark:text-brand-yellow">Gestionar Pagos</h1>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/admin",
        class: "px-4 py-2 rounded-lg bg-primary hover:bg-primary/90 text-white font-medium transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` Volver `);
          } else {
            return [
              createTextVNode(" Volver ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div></header><main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"><div class="bg-white dark:bg-surface-dark rounded-lg shadow p-6 border border-border-light dark:border-slate-800 mb-6"><h2 class="text-xl font-bold text-text-main dark:text-white mb-4">Filtros</h2><div class="grid grid-cols-1 md:grid-cols-3 gap-4"><div><label class="block text-sm font-medium text-text-main dark:text-slate-300 mb-2">Estado</label><select class="w-full rounded-lg border border-border-light dark:border-slate-700 bg-background-light dark:bg-background-dark text-text-main dark:text-white px-3 py-2"><option value=""${ssrIncludeBooleanAttr(Array.isArray(unref(filters).status) ? ssrLooseContain(unref(filters).status, "") : ssrLooseEqual(unref(filters).status, "")) ? " selected" : ""}>Todos</option><option value="Pendiente"${ssrIncludeBooleanAttr(Array.isArray(unref(filters).status) ? ssrLooseContain(unref(filters).status, "Pendiente") : ssrLooseEqual(unref(filters).status, "Pendiente")) ? " selected" : ""}>Pendiente</option><option value="Confirmado"${ssrIncludeBooleanAttr(Array.isArray(unref(filters).status) ? ssrLooseContain(unref(filters).status, "Confirmado") : ssrLooseEqual(unref(filters).status, "Confirmado")) ? " selected" : ""}>Confirmado</option><option value="Fallido"${ssrIncludeBooleanAttr(Array.isArray(unref(filters).status) ? ssrLooseContain(unref(filters).status, "Fallido") : ssrLooseEqual(unref(filters).status, "Fallido")) ? " selected" : ""}>Fallido</option></select></div><div><label class="block text-sm font-medium text-text-main dark:text-slate-300 mb-2">B\xFAsqueda</label><input${ssrRenderAttr("value", unref(searchQuery))} type="text" placeholder="N\xFAmero de pago..." class="w-full rounded-lg border border-border-light dark:border-slate-700 bg-background-light dark:bg-background-dark text-text-main dark:text-white px-3 py-2"></div><div><label class="block text-sm font-medium text-text-main dark:text-slate-300 mb-2">M\xE9todo</label><select class="w-full rounded-lg border border-border-light dark:border-slate-700 bg-background-light dark:bg-background-dark text-text-main dark:text-white px-3 py-2"><option value=""${ssrIncludeBooleanAttr(Array.isArray(unref(filters).method) ? ssrLooseContain(unref(filters).method, "") : ssrLooseEqual(unref(filters).method, "")) ? " selected" : ""}>Todos</option><option value="credit_card"${ssrIncludeBooleanAttr(Array.isArray(unref(filters).method) ? ssrLooseContain(unref(filters).method, "credit_card") : ssrLooseEqual(unref(filters).method, "credit_card")) ? " selected" : ""}>Tarjeta Cr\xE9dito</option><option value="paypal"${ssrIncludeBooleanAttr(Array.isArray(unref(filters).method) ? ssrLooseContain(unref(filters).method, "paypal") : ssrLooseEqual(unref(filters).method, "paypal")) ? " selected" : ""}>PayPal</option></select></div></div></div><div class="bg-white dark:bg-surface-dark rounded-lg shadow border border-border-light dark:border-slate-800 overflow-hidden"><table class="w-full"><thead class="bg-slate-50 dark:bg-slate-900 border-b border-border-light dark:border-slate-700"><tr><th class="px-6 py-3 text-left text-sm font-semibold text-text-main dark:text-white">N\xBA Pago</th><th class="px-6 py-3 text-left text-sm font-semibold text-text-main dark:text-white">Usuario</th><th class="px-6 py-3 text-left text-sm font-semibold text-text-main dark:text-white">Monto</th><th class="px-6 py-3 text-left text-sm font-semibold text-text-main dark:text-white">M\xE9todo</th><th class="px-6 py-3 text-left text-sm font-semibold text-text-main dark:text-white">Estado</th><th class="px-6 py-3 text-left text-sm font-semibold text-text-main dark:text-white">Fecha</th><th class="px-6 py-3 text-left text-sm font-semibold text-text-main dark:text-white">Acciones</th></tr></thead><tbody><!--[-->`);
      ssrRenderList(unref(filteredPayments), (pago) => {
        var _a, _b;
        _push(`<tr class="border-b border-border-light dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"><td class="px-6 py-4 text-sm text-text-main dark:text-white font-medium">${ssrInterpolate(pago.numero_pago)}</td><td class="px-6 py-4 text-sm text-text-main dark:text-white">${ssrInterpolate((_a = pago.usuario) == null ? void 0 : _a.nombre)} ${ssrInterpolate((_b = pago.usuario) == null ? void 0 : _b.apellido)}</td><td class="px-6 py-4 text-sm text-text-main dark:text-white font-medium">$${ssrInterpolate(pago.monto.toFixed(2))}</td><td class="px-6 py-4 text-sm text-text-muted dark:text-slate-400">`);
        if (pago.metodo_pago === "credit_card") {
          _push(`<span>Tarjeta Cr\xE9dito</span>`);
        } else if (pago.metodo_pago === "paypal") {
          _push(`<span>PayPal</span>`);
        } else {
          _push(`<span>${ssrInterpolate(pago.metodo_pago)}</span>`);
        }
        _push(`</td><td class="px-6 py-4 text-sm"><span class="${ssrRenderClass([getStatusClass(pago.estado), "px-3 py-1 rounded-full text-xs font-semibold"])}">${ssrInterpolate(pago.estado)}</span></td><td class="px-6 py-4 text-sm text-text-muted dark:text-slate-400">${ssrInterpolate(formatDate(pago.fecha_pago))}</td><td class="px-6 py-4 text-sm"><button class="text-primary hover:text-primary/80 font-medium">Ver</button></td></tr>`);
      });
      _push(`<!--]--></tbody></table>`);
      if (unref(filteredPayments).length === 0) {
        _push(`<div class="text-center py-12"><p class="text-text-muted dark:text-slate-400">No hay pagos</p></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></main></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/pagos.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=pagos-DtZqH0nc.mjs.map
