import { u as useHead, a as __nuxt_component_0 } from "../server.mjs";
import { defineComponent, reactive, ref, mergeProps, unref, withCtx, createVNode, createTextVNode, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent, ssrRenderList, ssrRenderClass } from "vue/server-renderer";
import "/root/quitus/frontbackquitus/frontend/node_modules/hookable/dist/index.mjs";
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
      title: "Panel de Control - Quitus"
    });
    const estadisticas = reactive({
      reservasActivas: 2,
      totalGasto: 450,
      totalReservas: 8,
      descuento: 10
    });
    const reservasRecientes = ref([
      {
        id: 1,
        vehiculo: "Toyota Corolla",
        desde: "2024-02-10",
        hasta: "2024-02-15",
        total: 225,
        estado: "Confirmada"
      },
      {
        id: 2,
        vehiculo: "Hyundai i10",
        desde: "2024-02-20",
        hasta: "2024-02-25",
        total: 175,
        estado: "Pendiente"
      }
    ]);
    const formatDate = (date) => {
      return new Date(date).toLocaleDateString("es-ES", {
        year: "numeric",
        month: "short",
        day: "numeric"
      });
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen bg-background-light dark:bg-background-dark" }, _attrs))}><div class="bg-primary dark:bg-slate-900 text-white p-6"><div class="max-w-7xl mx-auto"><h1 class="text-3xl font-bold">Panel de Control</h1><p class="text-slate-300">Bienvenido de vuelta</p></div></div><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"><div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12"><div class="bg-surface-light dark:bg-surface-dark rounded-xl p-6 shadow-lg"><div class="flex items-center justify-between mb-4"><h3 class="text-slate-600 dark:text-slate-400 font-semibold">Reservas Activas</h3><div class="bg-blue-100 dark:bg-blue-900 p-3 rounded-lg"><svg class="w-6 h-6 text-blue-600 dark:text-blue-400" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a2 2 0 100-4 2 2 0 000 4z" clip-rule="evenodd"></path></svg></div></div><p class="text-3xl font-bold text-primary dark:text-white">${ssrInterpolate(unref(estadisticas).reservasActivas)}</p><p class="text-sm text-slate-600 dark:text-slate-400 mt-2">en progreso</p></div><div class="bg-surface-light dark:bg-surface-dark rounded-xl p-6 shadow-lg"><div class="flex items-center justify-between mb-4"><h3 class="text-slate-600 dark:text-slate-400 font-semibold">Total Gasto</h3><div class="bg-green-100 dark:bg-green-900 p-3 rounded-lg"><svg class="w-6 h-6 text-green-600 dark:text-green-400" fill="currentColor" viewBox="0 0 20 20"><path d="M8.16 5a.5.5 0 00-.496.438l-.04.89h.427c.496 0 .982.044 1.45.128.27.046.55.117.831.214A.5.5 0 009.5 8v.5a.5.5 0 00.504.495c.88.032 1.723.201 2.5.498.776.293 1.5.747 2.121 1.328a.5.5 0 00.708 0 2.875 2.875 0 00-3.536-3.536.5.5 0 00-.707.707A2 2 0 0110 9a.5.5 0 00.5.5v1a1.5 1.5 0 00-1.5-1.5 3 3 0 00-1.5.429V5.438A.5.5 0 008.16 5z"></path></svg></div></div><p class="text-3xl font-bold text-primary dark:text-white">$${ssrInterpolate(unref(estadisticas).totalGasto)}</p><p class="text-sm text-slate-600 dark:text-slate-400 mt-2">en tus rentas</p></div><div class="bg-surface-light dark:bg-surface-dark rounded-xl p-6 shadow-lg"><div class="flex items-center justify-between mb-4"><h3 class="text-slate-600 dark:text-slate-400 font-semibold">Histórico Completo</h3><div class="bg-purple-100 dark:bg-purple-900 p-3 rounded-lg"><svg class="w-6 h-6 text-purple-600 dark:text-purple-400" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H7a1 1 0 01-1-1v-6z" clip-rule="evenodd"></path></svg></div></div><p class="text-3xl font-bold text-primary dark:text-white">${ssrInterpolate(unref(estadisticas).totalReservas)}</p><p class="text-sm text-slate-600 dark:text-slate-400 mt-2">reservas totales</p></div><div class="bg-surface-light dark:bg-surface-dark rounded-xl p-6 shadow-lg"><div class="flex items-center justify-between mb-4"><h3 class="text-slate-600 dark:text-slate-400 font-semibold">Descuento Disponible</h3><div class="bg-brand-yellow p-3 rounded-lg"><svg class="w-6 h-6 text-primary" fill="currentColor" viewBox="0 0 20 20"><path d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a2 2 0 100-4 2 2 0 000 4z"></path></svg></div></div><p class="text-3xl font-bold text-primary dark:text-white">${ssrInterpolate(unref(estadisticas).descuento)}%</p><p class="text-sm text-slate-600 dark:text-slate-400 mt-2">en tu próxima renta</p></div></div><div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/dashboard/reservas",
        class: "bg-surface-light dark:bg-surface-dark hover:shadow-xl transition p-6 rounded-xl border-l-4 border-brand-yellow"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<h3 class="text-lg font-bold text-primary dark:text-white mb-2"${_scopeId}>Mis Reservas</h3><p class="text-slate-600 dark:text-slate-400 text-sm"${_scopeId}>Ver y gestionar tus reservas</p>`);
          } else {
            return [
              createVNode("h3", { class: "text-lg font-bold text-primary dark:text-white mb-2" }, "Mis Reservas"),
              createVNode("p", { class: "text-slate-600 dark:text-slate-400 text-sm" }, "Ver y gestionar tus reservas")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/dashboard/perfil",
        class: "bg-surface-light dark:bg-surface-dark hover:shadow-xl transition p-6 rounded-xl border-l-4 border-blue-500"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<h3 class="text-lg font-bold text-primary dark:text-white mb-2"${_scopeId}>Mi Perfil</h3><p class="text-slate-600 dark:text-slate-400 text-sm"${_scopeId}>Editar información personal</p>`);
          } else {
            return [
              createVNode("h3", { class: "text-lg font-bold text-primary dark:text-white mb-2" }, "Mi Perfil"),
              createVNode("p", { class: "text-slate-600 dark:text-slate-400 text-sm" }, "Editar información personal")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/dashboard/pagos",
        class: "bg-surface-light dark:bg-surface-dark hover:shadow-xl transition p-6 rounded-xl border-l-4 border-green-500"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<h3 class="text-lg font-bold text-primary dark:text-white mb-2"${_scopeId}>Pagos</h3><p class="text-slate-600 dark:text-slate-400 text-sm"${_scopeId}>Histórico de pagos</p>`);
          } else {
            return [
              createVNode("h3", { class: "text-lg font-bold text-primary dark:text-white mb-2" }, "Pagos"),
              createVNode("p", { class: "text-slate-600 dark:text-slate-400 text-sm" }, "Histórico de pagos")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div class="bg-surface-light dark:bg-surface-dark rounded-xl shadow-lg p-6"><h2 class="text-2xl font-bold text-primary dark:text-white mb-6">Reservas Recientes</h2>`);
      if (unref(reservasRecientes).length === 0) {
        _push(`<div class="text-center py-8"><p class="text-slate-600 dark:text-slate-400">No tienes reservas recientes</p>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/vehiculos",
          class: "inline-block mt-4 bg-brand-yellow hover:bg-yellow-300 text-primary px-6 py-2 rounded-full font-bold transition"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` Hacer una Reserva `);
            } else {
              return [
                createTextVNode(" Hacer una Reserva ")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div>`);
      } else {
        _push(`<div class="overflow-x-auto"><table class="w-full text-sm text-left text-slate-700 dark:text-slate-300"><thead class="text-xs font-bold text-slate-900 dark:text-white bg-slate-100 dark:bg-slate-700"><tr><th class="px-6 py-3">Vehículo</th><th class="px-6 py-3">Desde</th><th class="px-6 py-3">Hasta</th><th class="px-6 py-3">Total</th><th class="px-6 py-3">Estado</th><th class="px-6 py-3">Acción</th></tr></thead><tbody><!--[-->`);
        ssrRenderList(unref(reservasRecientes), (reserva) => {
          _push(`<tr class="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50"><td class="px-6 py-4 font-semibold">${ssrInterpolate(reserva.vehiculo)}</td><td class="px-6 py-4">${ssrInterpolate(formatDate(reserva.desde))}</td><td class="px-6 py-4">${ssrInterpolate(formatDate(reserva.hasta))}</td><td class="px-6 py-4 font-bold text-primary dark:text-brand-yellow">$${ssrInterpolate(reserva.total)}</td><td class="px-6 py-4"><span class="${ssrRenderClass([
            "px-3 py-1 rounded-full text-xs font-bold",
            reserva.estado === "Confirmada" ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200" : reserva.estado === "Pendiente" ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200" : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
          ])}">${ssrInterpolate(reserva.estado)}</span></td><td class="px-6 py-4">`);
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: `/dashboard/reservas/${reserva.id}`,
            class: "text-brand-yellow hover:text-yellow-600 font-bold"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(` Ver `);
              } else {
                return [
                  createTextVNode(" Ver ")
                ];
              }
            }),
            _: 2
          }, _parent));
          _push(`</td></tr>`);
        });
        _push(`<!--]--></tbody></table></div>`);
      }
      _push(`</div></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/dashboard/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=index-cqlhNGTq.js.map
