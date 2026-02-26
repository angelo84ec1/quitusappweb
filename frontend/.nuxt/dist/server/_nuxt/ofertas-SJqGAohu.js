import { u as useHead, b as useLanguage, a as __nuxt_component_0 } from "../server.mjs";
import { defineComponent, ref, unref, withCtx, createTextVNode, toDisplayString, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrInterpolate, ssrRenderList, ssrRenderAttr, ssrRenderComponent } from "vue/server-renderer";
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
  __name: "ofertas",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: "Ofertas - Quitus Rent a Car"
    });
    const { currentLanguage } = useLanguage();
    const loading = ref(true);
    const ofertas = ref([]);
    const formatDate = (date) => {
      return new Date(date).toLocaleDateString("es-ES", {
        year: "numeric",
        month: "long",
        day: "numeric"
      });
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(_attrs)}><div class="bg-primary dark:bg-slate-900 py-12"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><h1 class="text-4xl font-bold text-white mb-4">${ssrInterpolate(unref(currentLanguage) === "es" ? "Ofertas Especiales" : "Special Offers")}</h1><p class="text-xl text-slate-200">${ssrInterpolate(unref(currentLanguage) === "es" ? "Obtén grandes descuentos en tus rentas" : "Get great discounts on your rentals")}</p></div></div><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">`);
      if (unref(loading)) {
        _push(`<div class="flex items-center justify-center h-96"><div class="animate-spin"><svg class="w-12 h-12 text-brand-yellow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg></div></div>`);
      } else if (unref(ofertas).length === 0) {
        _push(`<div class="text-center py-12"><p class="text-slate-600 dark:text-slate-400 text-lg">${ssrInterpolate(unref(currentLanguage) === "es" ? "No hay ofertas disponibles en este momento" : "No offers available at this time")}</p></div>`);
      } else {
        _push(`<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"><!--[-->`);
        ssrRenderList(unref(ofertas), (oferta) => {
          _push(`<div class="bg-surface-light dark:bg-surface-dark rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition transform hover:-translate-y-2 border-l-4 border-brand-yellow">`);
          if (oferta.imagen) {
            _push(`<div class="h-48 bg-slate-200 dark:bg-slate-700 overflow-hidden"><img${ssrRenderAttr("src", oferta.imagen.url)}${ssrRenderAttr("alt", oferta.titulo)} class="w-full h-full object-cover hover:scale-105 transition"></div>`);
          } else {
            _push(`<div class="h-48 bg-gradient-to-br from-brand-yellow to-primary flex items-center justify-center"><svg class="w-20 h-20 text-white opacity-50" fill="currentColor" viewBox="0 0 20 20"><path d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a2 2 0 100-4 2 2 0 000 4z"></path></svg></div>`);
          }
          _push(`<div class="p-6"><div class="flex items-center gap-2 mb-3">`);
          if (oferta.activa) {
            _push(`<span class="inline-block bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 text-xs font-bold px-3 py-1 rounded-full">${ssrInterpolate(unref(currentLanguage) === "es" ? "Activa" : "Active")}</span>`);
          } else {
            _push(`<!---->`);
          }
          _push(`<span class="inline-block bg-brand-yellow text-primary text-xs font-bold px-3 py-1 rounded-full">`);
          if (oferta.tipo_descuento === "Porcentaje") {
            _push(`<span> -${ssrInterpolate(oferta.porcentaje_descuento)}% </span>`);
          } else {
            _push(`<span> -$${ssrInterpolate(oferta.monto_descuento)}</span>`);
          }
          _push(`</span></div><h3 class="text-xl font-bold text-primary dark:text-white mb-2">${ssrInterpolate(oferta.titulo)}</h3><p class="text-slate-600 dark:text-slate-400 text-sm mb-4">${ssrInterpolate(oferta.descripcion ? oferta.descripcion.substring(0, 100) + "..." : "Disfruta de esta oferta especial en Quitus")}</p><div class="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 mb-4"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg><span>${ssrInterpolate(unref(currentLanguage) === "es" ? "Válida hasta:" : "Valid until:")} ${ssrInterpolate(formatDate(oferta.fecha_fin))}</span></div>`);
          if (oferta.minimo_dias) {
            _push(`<div class="text-sm text-slate-600 dark:text-slate-400 mb-4">${ssrInterpolate(unref(currentLanguage) === "es" ? "Mínimo" : "Minimum")} ${ssrInterpolate(oferta.minimo_dias)} ${ssrInterpolate(unref(currentLanguage) === "es" ? "días" : "days")}</div>`);
          } else {
            _push(`<!---->`);
          }
          if (oferta.codigo_promocional) {
            _push(`<div class="mb-4 p-3 bg-slate-100 dark:bg-slate-700 rounded-lg"><p class="text-xs text-slate-600 dark:text-slate-400 mb-1">Código Promocional:</p><div class="flex items-center gap-2"><code class="font-bold text-primary dark:text-brand-yellow">${ssrInterpolate(oferta.codigo_promocional)}</code><button class="text-brand-yellow hover:text-yellow-600 transition"><svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z"></path><path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H10a1 1 0 001-1V5a1 1 0 00-1-1H3zM14 7a1 1 0 00-1 1v6.05A2.5 2.5 0 0115.95 16H17a1 1 0 001-1v-5a1 1 0 00-.293-.707l-2-2A1 1 0 0015 7h-1z"></path></svg></button></div></div>`);
          } else {
            _push(`<!---->`);
          }
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: "/vehiculos",
            class: "w-full block text-center bg-brand-yellow hover:bg-yellow-300 text-primary px-4 py-3 rounded-lg font-bold transition shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(unref(currentLanguage) === "es" ? "Reservar Ahora" : "Book Now")}`);
              } else {
                return [
                  createTextVNode(toDisplayString(unref(currentLanguage) === "es" ? "Reservar Ahora" : "Book Now"), 1)
                ];
              }
            }),
            _: 2
          }, _parent));
          _push(`</div></div>`);
        });
        _push(`<!--]--></div>`);
      }
      _push(`</div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/ofertas.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=ofertas-SJqGAohu.js.map
