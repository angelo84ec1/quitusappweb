import { u as useHead, a as __nuxt_component_0 } from "../server.mjs";
import { defineComponent, ref, computed, mergeProps, withCtx, createTextVNode, unref, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual, ssrRenderAttr, ssrRenderList, ssrInterpolate, ssrRenderClass } from "vue/server-renderer";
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
  __name: "reservas",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: "Gestionar Reservas - Admin"
    });
    useApi();
    const reservations = ref([]);
    const searchQuery = ref("");
    const filters = ref({
      status: "",
      dateFrom: "",
      dateTo: ""
    });
    const filteredReservations = computed(() => {
      return reservations.value.filter((res) => {
        const reservaNum = (res.numero_reserva || res.numeroReserva || res.id || "").toString();
        const userName = (res.usuario?.nombre || "").toLowerCase();
        const searchLower = searchQuery.value.toLowerCase();
        const matchesSearch = reservaNum.includes(searchLower) || userName.includes(searchLower);
        const matchesStatus = !filters.value.status || res.estado === filters.value.status;
        let matchesDate = true;
        if (filters.value.dateFrom && res.desde) {
          matchesDate = new Date(res.desde) >= new Date(filters.value.dateFrom);
        }
        if (filters.value.dateTo && res.hasta) {
          matchesDate = matchesDate && new Date(res.hasta) <= new Date(filters.value.dateTo);
        }
        return matchesSearch && matchesStatus && matchesDate;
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
        "Confirmada": "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
        "Completada": "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
        "Cancelada": "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400"
      };
      return classes[status] || "bg-gray-100 text-gray-800";
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen bg-background-light dark:bg-background-dark" }, _attrs))}><header class="sticky top-0 z-50 bg-white dark:bg-surface-dark border-b border-border-light dark:border-slate-800 shadow-sm"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4"><div class="flex items-center justify-between"><h1 class="text-3xl font-bold text-primary dark:text-brand-yellow">Gestionar Reservas</h1>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/admin",
        class: "px-4 py-2 rounded-lg bg-primary hover:bg-primary/90 text-white font-medium transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` Volver al Dashboard `);
          } else {
            return [
              createTextVNode(" Volver al Dashboard ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div></header><main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"><div class="bg-white dark:bg-surface-dark rounded-lg shadow p-6 border border-border-light dark:border-slate-800 mb-6"><h2 class="text-xl font-bold text-text-main dark:text-white mb-4">Filtros</h2><div class="grid grid-cols-1 md:grid-cols-4 gap-4"><div><label class="block text-sm font-medium text-text-main dark:text-slate-300 mb-2">Estado</label><select class="w-full rounded-lg border border-border-light dark:border-slate-700 bg-background-light dark:bg-background-dark text-text-main dark:text-white px-3 py-2"><option value=""${ssrIncludeBooleanAttr(Array.isArray(unref(filters).status) ? ssrLooseContain(unref(filters).status, "") : ssrLooseEqual(unref(filters).status, "")) ? " selected" : ""}>Todos</option><option value="Pendiente"${ssrIncludeBooleanAttr(Array.isArray(unref(filters).status) ? ssrLooseContain(unref(filters).status, "Pendiente") : ssrLooseEqual(unref(filters).status, "Pendiente")) ? " selected" : ""}>Pendiente</option><option value="Confirmada"${ssrIncludeBooleanAttr(Array.isArray(unref(filters).status) ? ssrLooseContain(unref(filters).status, "Confirmada") : ssrLooseEqual(unref(filters).status, "Confirmada")) ? " selected" : ""}>Confirmada</option><option value="Completada"${ssrIncludeBooleanAttr(Array.isArray(unref(filters).status) ? ssrLooseContain(unref(filters).status, "Completada") : ssrLooseEqual(unref(filters).status, "Completada")) ? " selected" : ""}>Completada</option><option value="Cancelada"${ssrIncludeBooleanAttr(Array.isArray(unref(filters).status) ? ssrLooseContain(unref(filters).status, "Cancelada") : ssrLooseEqual(unref(filters).status, "Cancelada")) ? " selected" : ""}>Cancelada</option></select></div><div><label class="block text-sm font-medium text-text-main dark:text-slate-300 mb-2">Búsqueda</label><input${ssrRenderAttr("value", unref(searchQuery))} type="text" placeholder="Buscar por usuario o número" class="w-full rounded-lg border border-border-light dark:border-slate-700 bg-background-light dark:bg-background-dark text-text-main dark:text-white px-3 py-2"></div><div><label class="block text-sm font-medium text-text-main dark:text-slate-300 mb-2">Desde</label><input${ssrRenderAttr("value", unref(filters).dateFrom)} type="date" class="w-full rounded-lg border border-border-light dark:border-slate-700 bg-background-light dark:bg-background-dark text-text-main dark:text-white px-3 py-2"></div><div><label class="block text-sm font-medium text-text-main dark:text-slate-300 mb-2">Hasta</label><input${ssrRenderAttr("value", unref(filters).dateTo)} type="date" class="w-full rounded-lg border border-border-light dark:border-slate-700 bg-background-light dark:bg-background-dark text-text-main dark:text-white px-3 py-2"></div></div></div><div class="bg-white dark:bg-surface-dark rounded-lg shadow border border-border-light dark:border-slate-800 overflow-hidden"><table class="w-full"><thead class="bg-slate-50 dark:bg-slate-900 border-b border-border-light dark:border-slate-700"><tr><th class="px-6 py-3 text-left text-sm font-semibold text-text-main dark:text-white">Nº Reserva</th><th class="px-6 py-3 text-left text-sm font-semibold text-text-main dark:text-white">Usuario</th><th class="px-6 py-3 text-left text-sm font-semibold text-text-main dark:text-white">Vehículo</th><th class="px-6 py-3 text-left text-sm font-semibold text-text-main dark:text-white">Fechas</th><th class="px-6 py-3 text-left text-sm font-semibold text-text-main dark:text-white">Total</th><th class="px-6 py-3 text-left text-sm font-semibold text-text-main dark:text-white">Estado</th><th class="px-6 py-3 text-left text-sm font-semibold text-text-main dark:text-white">Acciones</th></tr></thead><tbody><!--[-->`);
      ssrRenderList(unref(filteredReservations), (reservation) => {
        _push(`<tr class="border-b border-border-light dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"><td class="px-6 py-4 text-sm text-text-main dark:text-white font-medium">#${ssrInterpolate(reservation.numero_reserva || reservation.id)}</td><td class="px-6 py-4 text-sm text-text-main dark:text-white">${ssrInterpolate(reservation.usuario?.nombre || "N/A")} ${ssrInterpolate(reservation.usuario?.apellido || "")}</td><td class="px-6 py-4 text-sm text-text-main dark:text-white">${ssrInterpolate(reservation.vehiculo?.marca || "N/A")} ${ssrInterpolate(reservation.vehiculo?.modelo || "")}</td><td class="px-6 py-4 text-sm text-text-muted dark:text-slate-400">${ssrInterpolate(formatDate(reservation.desde))} - ${ssrInterpolate(formatDate(reservation.hasta))}</td><td class="px-6 py-4 text-sm text-text-main dark:text-white font-medium">$${ssrInterpolate((reservation.precioTotal || reservation.total || 0).toFixed(2))}</td><td class="px-6 py-4 text-sm"><span class="${ssrRenderClass([getStatusClass(reservation.estado), "px-3 py-1 rounded-full text-xs font-semibold"])}">${ssrInterpolate(reservation.estado)}</span></td><td class="px-6 py-4 text-sm"><button class="text-primary hover:text-primary/80 font-medium mr-4"> Editar </button><button class="text-red-500 hover:text-red-600 font-medium"> Eliminar </button></td></tr>`);
      });
      _push(`<!--]--></tbody></table>`);
      if (unref(filteredReservations).length === 0) {
        _push(`<div class="text-center py-12"><p class="text-text-muted dark:text-slate-400">No hay reservas</p></div>`);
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/reservas.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=reservas-BhjXFFkl.js.map
