import { u as useHead, b as useLanguage, e as useRouter, a as __nuxt_component_0, c as useRuntimeConfig } from "../server.mjs";
import { defineComponent, ref, computed, mergeProps, unref, withCtx, createTextVNode, toDisplayString, createVNode, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent, ssrRenderStyle, ssrRenderList, ssrIncludeBooleanAttr, ssrLooseContain, ssrRenderAttr, ssrLooseEqual } from "vue/server-renderer";
import { u as useReservation } from "./useReservation-BJCiA7Qd.js";
import "/root/quitus/frontbackquitus/frontend/node_modules/ofetch/dist/node.mjs";
import "#internal/nuxt/paths";
import "/root/quitus/frontbackquitus/frontend/node_modules/hookable/dist/index.mjs";
import "/root/quitus/frontbackquitus/frontend/node_modules/unctx/dist/index.mjs";
import "/root/quitus/frontbackquitus/frontend/node_modules/h3/dist/index.mjs";
import "vue-router";
import "/root/quitus/frontbackquitus/frontend/node_modules/defu/dist/defu.mjs";
import "/root/quitus/frontbackquitus/frontend/node_modules/ufo/dist/index.mjs";
import "/root/quitus/frontbackquitus/frontend/node_modules/@unhead/vue/dist/index.mjs";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "vehiculos",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: "Vehículos - Quitus Rent a Car",
      meta: [
        {
          name: "description",
          content: "Selecciona el vehículo perfecto para tu viaje en Ecuador"
        }
      ]
    });
    const { calculateTotalPrice, formatDate } = useReservation();
    const { currentLanguage, t, translateDynamic } = useLanguage();
    useRouter();
    const config = useRuntimeConfig();
    const vehicles = ref([]);
    const searchParams = ref(null);
    const daysCount = ref(1);
    const sortBy = ref("recomendado");
    const filters = ref({
      categories: [],
      transmissions: [],
      features: []
    });
    const categories = ref(["ECONOMICOS", "SEDANES", "SUV", "LUJO"]);
    const filteredVehicles = computed(() => {
      let result = [...vehicles.value];
      if (filters.value.categories.length > 0) {
        result = result.filter((v) => filters.value.categories.includes(v.categoria));
      }
      if (filters.value.transmissions.length > 0) {
        result = result.filter((v) => filters.value.transmissions.includes(v.transmision));
      }
      if (filters.value.features.length > 0) {
        if (filters.value.features.includes("Aire Acondicionado")) {
          result = result.filter((v) => v.aire_acondicionado);
        }
      }
      return result;
    });
    const sortedVehicles = computed(() => {
      const sorted = [...filteredVehicles.value];
      switch (sortBy.value) {
        case "precio-asc":
          return sorted.sort((a, b) => a.precio_dia - b.precio_dia);
        case "precio-desc":
          return sorted.sort((a, b) => b.precio_dia - a.precio_dia);
        default:
          return sorted;
      }
    });
    const getVehicleImage = (vehicle) => {
      if (vehicle.imagen?.url) {
        const url = vehicle.imagen.url;
        if (url.startsWith("/")) {
          return `${config.public.apiBase}${url}`;
        }
        return url;
      }
      return 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="200" height="200"%3E%3Crect fill="%23e0e0e0" width="200" height="200"/%3E%3C/svg%3E';
    };
    const getVehiclePricePerDay = (vehicle) => {
      const { getPriceForDays: getPriceForDays2 } = useReservation();
      return getPriceForDays2(vehicle, daysCount.value);
    };
    const calculateVehiclePrice = (vehicle) => {
      return calculateTotalPrice(vehicle, daysCount.value);
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "bg-background-light dark:bg-background-dark min-h-screen flex flex-col" }, _attrs))}><header class="sticky top-0 z-50 bg-white dark:bg-surface-dark border-b border-border-light dark:border-slate-800 shadow-sm"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="flex items-center justify-between h-16"><div class="flex items-center gap-4"></div><div class="md:hidden"><button class="p-2 text-text-main dark:text-slate-200"><span class="material-icons">menu</span></button></div></div></div></header><div class="sticky top-16 z-40 bg-white/95 dark:bg-surface-dark/95 backdrop-blur-sm border-b border-border-light dark:border-slate-800 shadow-sm"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3"><div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4"><div class="flex flex-col sm:flex-row gap-2 sm:gap-6 text-sm"><div class="flex items-center gap-2"><span class="material-icons text-primary text-[20px]">location_on</span><div><span class="text-text-muted text-xs block font-medium">${ssrInterpolate(unref(t)("label.pickup_dropoff"))}</span><span class="font-bold text-text-main dark:text-white">${ssrInterpolate(unref(searchParams)?.pickupLocation || unref(translateDynamic)("No seleccionado", "label"))}</span></div></div><div class="hidden sm:block w-px h-8 bg-border-light dark:bg-slate-700"></div><div class="flex items-center gap-2"><span class="material-icons text-primary text-[20px]">calendar_month</span><div><span class="text-text-muted text-xs block font-medium">${ssrInterpolate(unref(t)("label.dates"))}</span><span class="font-bold text-text-main dark:text-white">${ssrInterpolate(unref(formatDate)(unref(searchParams)?.pickupDate || ""))} ${ssrInterpolate(unref(searchParams)?.pickupTime || "--:--")} - ${ssrInterpolate(unref(formatDate)(unref(searchParams)?.dropoffDate || ""))} ${ssrInterpolate(unref(searchParams)?.dropoffTime || "--:--")} (${ssrInterpolate(unref(daysCount))} ${ssrInterpolate(unref(t)("label.days"))}) </span></div></div></div>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: "text-primary text-sm font-bold hover:underline flex items-center gap-1 self-end sm:self-auto"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(t)("label.edit_search"))} <span class="material-icons text-[16px]"${_scopeId}>edit</span>`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(t)("label.edit_search")) + " ", 1),
              createVNode("span", { class: "material-icons text-[16px]" }, "edit")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div></div><main class="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 flex gap-8"><aside class="hidden lg:block w-64 shrink-0 space-y-8"><div class="flex items-center justify-between pb-4 border-b border-border-light dark:border-slate-700"><h3 class="font-bold text-text-main dark:text-white">${ssrInterpolate(unref(t)("label.filters"))}</h3><button class="text-xs text-text-muted hover:text-primary">${ssrInterpolate(unref(t)("label.reset_all"))}</button></div><div class="space-y-4"><h4 class="font-bold text-sm text-text-main dark:text-white">${ssrInterpolate(unref(t)("label.price_range"))}</h4><div class="relative pt-6 pb-2"><div class="h-1 w-full bg-border-light dark:bg-slate-700 rounded-full"><div class="absolute h-1 bg-primary rounded-full" style="${ssrRenderStyle({ left: "10%", right: "30%" })}"></div></div></div><div class="text-xs text-text-muted">$30 - $150</div></div><div class="space-y-3"><h4 class="font-bold text-sm text-text-main dark:text-white">${ssrInterpolate(unref(t)("label.vehicle_type"))}</h4><div class="space-y-2"><!--[-->`);
      ssrRenderList(unref(categories), (cat) => {
        _push(`<label class="flex items-center gap-3 cursor-pointer group"><input${ssrIncludeBooleanAttr(Array.isArray(unref(filters).categories) ? ssrLooseContain(unref(filters).categories, cat) : unref(filters).categories) ? " checked" : ""}${ssrRenderAttr("value", cat)} type="checkbox" class="rounded border-border-light text-primary focus:ring-primary h-5 w-5"><span class="text-sm text-text-main dark:text-slate-200 group-hover:text-primary transition-colors">${ssrInterpolate(unref(translateDynamic)(cat, "category"))}</span></label>`);
      });
      _push(`<!--]--></div></div><div class="space-y-3 pt-4 border-t border-border-light dark:border-slate-700"><h4 class="font-bold text-sm text-text-main dark:text-white">${ssrInterpolate(unref(t)("label.transmission"))}</h4><div class="space-y-2"><label class="flex items-center gap-3 cursor-pointer group"><input${ssrIncludeBooleanAttr(Array.isArray(unref(filters).transmissions) ? ssrLooseContain(unref(filters).transmissions, "Automática") : unref(filters).transmissions) ? " checked" : ""} value="Automática" type="checkbox" class="rounded border-border-light text-primary focus:ring-primary h-5 w-5"><span class="text-sm text-text-main dark:text-slate-200 group-hover:text-primary transition-colors">${ssrInterpolate(unref(translateDynamic)("Automática", "transmission"))}</span></label><label class="flex items-center gap-3 cursor-pointer group"><input${ssrIncludeBooleanAttr(Array.isArray(unref(filters).transmissions) ? ssrLooseContain(unref(filters).transmissions, "Manual") : unref(filters).transmissions) ? " checked" : ""} value="Manual" type="checkbox" class="rounded border-border-light text-primary focus:ring-primary h-5 w-5"><span class="text-sm text-text-main dark:text-slate-200 group-hover:text-primary transition-colors">${ssrInterpolate(unref(translateDynamic)("Manual", "transmission"))}</span></label></div></div><div class="space-y-3 pt-4 border-t border-border-light dark:border-slate-700"><h4 class="font-bold text-sm text-text-main dark:text-white">${ssrInterpolate(unref(t)("label.features"))}</h4><div class="space-y-2"><label class="flex items-center gap-3 cursor-pointer group"><input${ssrIncludeBooleanAttr(Array.isArray(unref(filters).features) ? ssrLooseContain(unref(filters).features, "Aire Acondicionado") : unref(filters).features) ? " checked" : ""} value="Aire Acondicionado" type="checkbox" class="rounded border-border-light text-primary focus:ring-primary h-5 w-5"><span class="text-sm text-text-main dark:text-slate-200 group-hover:text-primary transition-colors">${ssrInterpolate(unref(translateDynamic)("Aire Acondicionado", "feature"))}</span></label></div></div></aside><div class="flex-1 flex flex-col"><div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6"><div><h1 class="text-2xl font-bold text-text-main dark:text-white">${ssrInterpolate(unref(t)("label.available_vehicles"))} (${ssrInterpolate(unref(filteredVehicles).length)} ${ssrInterpolate(unref(t)("label.found"))})</h1><p class="text-sm text-text-muted dark:text-slate-400">${ssrInterpolate(unref(t)("label.price_includes"))}</p></div><div class="flex items-center gap-2"><label class="text-sm font-medium text-text-main dark:text-slate-200 whitespace-nowrap" for="sort">${ssrInterpolate(unref(t)("label.sort_by"))}</label><div class="relative"><select class="appearance-none bg-white dark:bg-slate-800 border border-border-light dark:border-slate-700 text-text-main dark:text-white text-sm rounded-lg focus:ring-primary focus:border-primary block w-full pl-3 pr-8 py-2 cursor-pointer shadow-sm" id="sort"><option value="recomendado"${ssrIncludeBooleanAttr(Array.isArray(unref(sortBy)) ? ssrLooseContain(unref(sortBy), "recomendado") : ssrLooseEqual(unref(sortBy), "recomendado")) ? " selected" : ""}>${ssrInterpolate(unref(t)("label.recommended"))}</option><option value="precio-asc"${ssrIncludeBooleanAttr(Array.isArray(unref(sortBy)) ? ssrLooseContain(unref(sortBy), "precio-asc") : ssrLooseEqual(unref(sortBy), "precio-asc")) ? " selected" : ""}>${ssrInterpolate(unref(t)("label.price_low_to_high"))}</option><option value="precio-desc"${ssrIncludeBooleanAttr(Array.isArray(unref(sortBy)) ? ssrLooseContain(unref(sortBy), "precio-desc") : ssrLooseEqual(unref(sortBy), "precio-desc")) ? " selected" : ""}>${ssrInterpolate(unref(t)("label.price_high_to_low"))}</option></select><div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-text-main dark:text-white"><span class="material-icons text-[20px]">expand_more</span></div></div></div></div><div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"><!--[-->`);
      ssrRenderList(unref(sortedVehicles), (vehicle) => {
        _push(`<article class="group bg-white dark:bg-surface-dark rounded-xl border border-border-light dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col"><div class="relative h-48 overflow-hidden bg-gray-100 dark:bg-slate-800"><div class="absolute top-3 left-3 bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-200 text-xs font-bold px-2 py-1 rounded">${ssrInterpolate(vehicle.categoria)}</div><div class="w-full h-full bg-center bg-contain bg-no-repeat group-hover:scale-105 transition-transform duration-500" style="${ssrRenderStyle({ backgroundImage: `url('${getVehicleImage(vehicle)}')` })}"></div></div><div class="p-5 flex flex-col flex-grow"><div class="mb-4"><h3 class="text-lg font-bold text-text-main dark:text-white leading-tight">${ssrInterpolate(vehicle.marca)} ${ssrInterpolate(vehicle.modelo)}</h3><p class="text-xs text-text-muted dark:text-slate-400 mt-1 font-medium uppercase tracking-wide">${ssrInterpolate(vehicle.categoria)}</p></div><div class="grid grid-cols-2 gap-y-3 gap-x-2 mb-6"><div class="flex items-center gap-2 text-sm text-text-main/80 dark:text-slate-300"><span class="material-icons text-text-muted dark:text-slate-400 text-[18px]">person</span><span>${ssrInterpolate(vehicle.capacidad_pasajeros)} ${ssrInterpolate(unref(t)("vehicles.seats"))}</span></div><div class="flex items-center gap-2 text-sm text-text-main/80 dark:text-slate-300"><span class="material-icons text-text-muted dark:text-slate-400 text-[18px]">work</span><span>${ssrInterpolate(vehicle.maletas)} ${ssrInterpolate(unref(t)("vehicles.luggage"))}</span></div><div class="flex items-center gap-2 text-sm text-text-main/80 dark:text-slate-300"><span class="material-icons text-text-muted dark:text-slate-400 text-[18px]">${ssrInterpolate(vehicle.transmision === "Manual" ? "settings" : "settings_suggest")}</span><span>${ssrInterpolate(unref(translateDynamic)(vehicle.transmision, "transmission"))}</span></div>`);
        if (vehicle.aire_acondicionado) {
          _push(`<div class="flex items-center gap-2 text-sm text-text-main/80 dark:text-slate-300"><span class="material-icons text-text-muted dark:text-slate-400 text-[18px]">ac_unit</span><span>${ssrInterpolate(unref(t)("vehicles.ac"))}</span></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div><div class="mt-auto pt-4 border-t border-border-light dark:border-slate-700"><div class="flex items-end justify-between gap-4"><div><div class="flex items-baseline gap-1"><span class="text-2xl font-bold text-primary dark:text-brand-yellow">$${ssrInterpolate(getVehiclePricePerDay(vehicle))}</span><span class="text-sm text-text-muted dark:text-slate-400">${ssrInterpolate(unref(t)("vehicles.per_day"))}</span></div><p class="text-xs text-text-muted dark:text-slate-400 mt-0.5">${ssrInterpolate(unref(t)("vehicles.total"))} $${ssrInterpolate(calculateVehiclePrice(vehicle))}</p></div><button class="bg-primary hover:opacity-90 dark:hover:opacity-80 text-accent text-sm font-bold py-2.5 px-6 rounded-lg transition-all shadow-sm">${ssrInterpolate(unref(t)("label.rent"))}</button></div></div></div></article>`);
      });
      _push(`<!--]--></div>`);
      if (unref(filteredVehicles).length === 0) {
        _push(`<div class="flex-1 flex items-center justify-center"><div class="text-center"><span class="material-icons text-6xl text-text-muted/50 mb-4">directions_car</span><h3 class="text-xl font-bold text-text-main dark:text-white mb-2">${ssrInterpolate(unref(t)("vehicles.no_results"))}</h3><p class="text-sm text-text-muted dark:text-slate-400">${ssrInterpolate(unref(currentLanguage) === "es" ? "Intenta cambiar tus criterios de búsqueda" : "Try changing your search criteria")}</p></div></div>`);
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/vehiculos.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=vehiculos-BbeJT5Y3.js.map
