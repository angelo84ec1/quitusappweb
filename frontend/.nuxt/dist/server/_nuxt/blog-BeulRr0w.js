import { u as useHead, b as useLanguage, a as __nuxt_component_0 } from "../server.mjs";
import { defineComponent, ref, unref, withCtx, createTextVNode, toDisplayString, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrInterpolate, ssrRenderAttr, ssrRenderComponent, ssrRenderList } from "vue/server-renderer";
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
  __name: "blog",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: "Blog - Quitus Rent a Car"
    });
    const { currentLanguage } = useLanguage();
    const loading = ref(true);
    const articulos = ref([]);
    const formatDate = (date) => {
      return new Date(date).toLocaleDateString("es-ES", {
        year: "numeric",
        month: "long",
        day: "numeric"
      });
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(_attrs)}><div class="bg-primary dark:bg-slate-900 py-12"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><h1 class="text-4xl font-bold text-white mb-4">${ssrInterpolate(unref(currentLanguage) === "es" ? "Blog de Quitus" : "Quitus Blog")}</h1><p class="text-xl text-slate-200">${ssrInterpolate(unref(currentLanguage) === "es" ? "Consejos, historias y noticias sobre renta de vehículos" : "Tips, stories and news about car rentals")}</p></div></div><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">`);
      if (unref(loading)) {
        _push(`<div class="flex items-center justify-center h-96"><div class="animate-spin"><svg class="w-12 h-12 text-brand-yellow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg></div></div>`);
      } else if (unref(articulos).length === 0) {
        _push(`<div class="text-center py-12"><p class="text-slate-600 dark:text-slate-400 text-lg">${ssrInterpolate(unref(currentLanguage) === "es" ? "No hay artículos disponibles" : "No articles available")}</p></div>`);
      } else {
        _push(`<div>`);
        if (unref(articulos)[0]) {
          _push(`<div class="mb-16"><div class="bg-surface-light dark:bg-surface-dark rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition"><div class="grid grid-cols-1 md:grid-cols-2"><div class="h-64 md:h-auto bg-slate-200 dark:bg-slate-700">`);
          if (unref(articulos)[0].imagen) {
            _push(`<img${ssrRenderAttr("src", unref(articulos)[0].imagen.url)}${ssrRenderAttr("alt", unref(articulos)[0].titulo)} class="w-full h-full object-cover">`);
          } else {
            _push(`<div class="w-full h-full flex items-center justify-center bg-gradient-to-br from-brand-yellow to-primary"><svg class="w-20 h-20 text-white opacity-50" fill="currentColor" viewBox="0 0 20 20"><path d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z"></path></svg></div>`);
          }
          _push(`</div><div class="p-8 flex flex-col justify-between"><div><div class="flex items-center gap-4 mb-4"><span class="inline-block bg-brand-yellow text-primary text-xs font-bold px-3 py-1 rounded-full">${ssrInterpolate(unref(articulos)[0].categoria)}</span><span class="text-slate-600 dark:text-slate-400 text-sm">${ssrInterpolate(formatDate(unref(articulos)[0].fecha_publicacion))}</span></div><h2 class="text-3xl font-bold text-primary dark:text-white mb-4">${ssrInterpolate(unref(articulos)[0].titulo)}</h2><p class="text-slate-600 dark:text-slate-400 text-lg mb-4">${ssrInterpolate(unref(articulos)[0].extracto || unref(articulos)[0].contenido.substring(0, 150) + "...")}</p></div><div class="flex items-center justify-between"><span class="text-slate-600 dark:text-slate-400 text-sm">${ssrInterpolate(unref(currentLanguage) === "es" ? "Por" : "By")} ${ssrInterpolate(unref(articulos)[0].autor || "Admin")}</span>`);
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: `/blog/${unref(articulos)[0].slug}`,
            class: "inline-block bg-brand-yellow hover:bg-yellow-300 text-primary px-6 py-2 rounded-full font-bold transition shadow-md hover:shadow-lg"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(unref(currentLanguage) === "es" ? "Leer Más" : "Read More")}`);
              } else {
                return [
                  createTextVNode(toDisplayString(unref(currentLanguage) === "es" ? "Leer Más" : "Read More"), 1)
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(`</div></div></div></div></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<div><h3 class="text-2xl font-bold text-primary dark:text-white mb-8">${ssrInterpolate(unref(currentLanguage) === "es" ? "Últimos Artículos" : "Latest Articles")}</h3><div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"><!--[-->`);
        ssrRenderList(unref(articulos).slice(1), (articulo) => {
          _push(`<div class="bg-surface-light dark:bg-surface-dark rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition transform hover:-translate-y-2"><div class="h-48 bg-slate-200 dark:bg-slate-700 overflow-hidden">`);
          if (articulo.imagen) {
            _push(`<img${ssrRenderAttr("src", articulo.imagen.url)}${ssrRenderAttr("alt", articulo.titulo)} class="w-full h-full object-cover hover:scale-105 transition">`);
          } else {
            _push(`<div class="w-full h-full flex items-center justify-center bg-gradient-to-br from-brand-yellow to-primary"><svg class="w-16 h-16 text-white opacity-50" fill="currentColor" viewBox="0 0 20 20"><path d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z"></path></svg></div>`);
          }
          _push(`</div><div class="p-6"><div class="flex items-center gap-2 mb-3"><span class="inline-block bg-brand-yellow text-primary text-xs font-bold px-3 py-1 rounded-full">${ssrInterpolate(articulo.categoria)}</span></div><h3 class="text-xl font-bold text-primary dark:text-white mb-2">${ssrInterpolate(articulo.titulo)}</h3><p class="text-slate-600 dark:text-slate-400 text-sm mb-4">${ssrInterpolate(articulo.extracto || articulo.contenido.substring(0, 80) + "...")}</p><div class="flex items-center justify-between text-sm text-slate-600 dark:text-slate-400"><span>${ssrInterpolate(formatDate(articulo.fecha_publicacion))}</span><span class="flex items-center gap-1"><svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M10 12a2 2 0 100-4 2 2 0 000 4z"></path><path fill-rule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clip-rule="evenodd"></path></svg> ${ssrInterpolate(articulo.visualizaciones || 0)}</span></div></div></div>`);
        });
        _push(`<!--]--></div></div></div>`);
      }
      _push(`</div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/blog.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=blog-BeulRr0w.js.map
