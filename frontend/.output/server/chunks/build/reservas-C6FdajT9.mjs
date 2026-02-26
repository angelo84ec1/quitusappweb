import { u as useHead, b as useLanguage, e as useRouter, a as __nuxt_component_0, c as useRuntimeConfig } from './server.mjs';
import { defineComponent, ref, computed, mergeProps, unref, withCtx, createTextVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderStyle, ssrRenderComponent, ssrIncludeBooleanAttr, ssrLooseEqual, ssrLooseContain, ssrRenderAttr } from 'vue/server-renderer';
import { u as useReservation } from './useReservation-BJCiA7Qd.mjs';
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
  __name: "reservas",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: "Resumen de Reserva - Quitus Rent a Car",
      meta: [
        {
          name: "description",
          content: "Revisa y confirma los detalles de tu reserva"
        }
      ]
    });
    const { formatDate } = useReservation();
    const { currentLanguage, t, translateDynamic } = useLanguage();
    useRouter();
    const config = useRuntimeConfig();
    const selectedVehicle = ref(null);
    const searchParams = ref(null);
    const selectedInsurance = ref("basico");
    const expandedInsurance = ref("");
    const extras = ref({
      babySeat: false,
      additionalDriver: false
    });
    const driverInfo = ref({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      ageConfirmed: false
    });
    const insurancePrices = {
      basico: 0,
      estandar: 10,
      premium: 30
    };
    const vehicleRentalPrice = computed(() => {
      var _a;
      return ((_a = selectedVehicle.value) == null ? void 0 : _a.precioTotal) || 0;
    });
    const insurancePrice = computed(() => {
      var _a;
      const price = insurancePrices[selectedInsurance.value];
      return price * (((_a = selectedVehicle.value) == null ? void 0 : _a.dias) || 1);
    });
    const extrasPrice = computed(() => {
      var _a, _b;
      let total = 0;
      if (extras.value.babySeat) {
        total += 5 * (((_a = selectedVehicle.value) == null ? void 0 : _a.dias) || 1);
      }
      if (extras.value.additionalDriver) {
        total += 12 * (((_b = selectedVehicle.value) == null ? void 0 : _b.dias) || 1);
      }
      return total;
    });
    const taxesPrice = computed(() => {
      const subtotal = vehicleRentalPrice.value + insurancePrice.value + extrasPrice.value;
      return Math.round(subtotal * 0.12 * 100) / 100;
    });
    const discountPrice = computed(() => {
      const subtotal = vehicleRentalPrice.value + insurancePrice.value + extrasPrice.value + taxesPrice.value;
      return Math.round(subtotal * 0.08 * 100) / 100;
    });
    const totalPrice = computed(() => {
      return vehicleRentalPrice.value + insurancePrice.value + extrasPrice.value + taxesPrice.value - discountPrice.value;
    });
    const getVehicleImage = () => {
      var _a, _b;
      if ((_b = (_a = selectedVehicle.value) == null ? void 0 : _a.imagen) == null ? void 0 : _b.url) {
        return `${config.public.apiBase}${selectedVehicle.value.imagen.url}`;
      }
      return 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="200" height="200"%3E%3Crect fill="%23e0e0e0" width="200" height="200"/%3E%3C/svg%3E';
    };
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p, _q, _r, _s, _t;
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "relative flex min-h-screen w-full flex-col overflow-x-hidden bg-background-light dark:bg-background-dark" }, _attrs))}><header class="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-solid border-border-light dark:border-slate-800 bg-surface-light dark:bg-surface-dark px-4 md:px-10 py-3 shadow-sm"><div class="flex items-center gap-4"></div></header><main class="flex-grow layout-container flex flex-col items-center py-8 px-4 md:px-6 lg:px-40"><div class="w-full max-w-[1200px] flex flex-col gap-8"><div class="w-full"><div class="flex flex-col gap-2"><div class="flex gap-6 justify-between items-end"><p class="text-text-main dark:text-white text-base font-medium leading-normal">${ssrInterpolate(unref(t)("reservation.step"))}</p><span class="text-slate-500 dark:text-slate-400 text-xs font-medium uppercase tracking-wider">${ssrInterpolate(unref(t)("reservation.next_step"))}</span></div><div class="rounded-full bg-slate-200 dark:bg-slate-700 h-2 overflow-hidden"><div class="h-full rounded-full bg-brand-yellow transition-all duration-500" style="${ssrRenderStyle({ "width": "50%" })}"></div></div></div></div><div class="flex flex-col lg:flex-row gap-8 items-start"><div class="flex flex-col gap-6 flex-1 w-full min-w-0"><div><h1 class="text-text-main dark:text-white text-3xl md:text-4xl font-black leading-tight tracking-[-0.033em] mb-2">${ssrInterpolate(unref(t)("reservation.summary_title"))}</h1><p class="text-text-muted dark:text-slate-400 text-base font-normal leading-normal">${ssrInterpolate(unref(t)("reservation.summary_desc"))}</p></div><div class="bg-surface-light dark:bg-surface-dark rounded-xl shadow-sm border border-border-light dark:border-slate-800 p-6"><div class="flex justify-between items-center mb-4"><h3 class="text-lg font-bold text-text-main dark:text-white">${ssrInterpolate(unref(t)("reservation.vehicle_selected"))}</h3>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/vehiculos",
        class: "text-primary text-sm font-bold hover:underline"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(t)("reservation.change_vehicle"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(t)("reservation.change_vehicle")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div class="flex flex-col md:flex-row gap-6"><div class="w-full md:w-1/3 aspect-[4/3] rounded-lg bg-slate-100 dark:bg-slate-800 overflow-hidden relative"><div class="w-full h-full bg-center bg-contain bg-no-repeat" style="${ssrRenderStyle({ backgroundImage: `url('${getVehicleImage()}')` })}"></div></div><div class="flex-1 flex flex-col gap-3"><div><h4 class="text-2xl font-bold text-text-main dark:text-white">${ssrInterpolate((_a = unref(selectedVehicle)) == null ? void 0 : _a.marca)} ${ssrInterpolate((_b = unref(selectedVehicle)) == null ? void 0 : _b.modelo)}</h4><p class="text-text-muted dark:text-slate-400 text-sm">${ssrInterpolate(unref(translateDynamic)((_c = unref(selectedVehicle)) == null ? void 0 : _c.categoria, "category"))} ${ssrInterpolate(unref(t)("reservation.or_similar"))}</p></div><div class="flex flex-wrap gap-2 mt-2"><div class="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-slate-100 dark:bg-slate-800 border border-border-light dark:border-slate-700 pl-2 pr-3"><span class="material-icons text-slate-600 dark:text-slate-300 text-[18px]">${ssrInterpolate(((_d = unref(selectedVehicle)) == null ? void 0 : _d.transmision) === "Manual" ? "settings" : "settings_suggest")}</span><p class="text-text-main dark:text-slate-200 text-xs font-medium">${ssrInterpolate(unref(translateDynamic)((_e = unref(selectedVehicle)) == null ? void 0 : _e.transmision, "transmission"))}</p></div><div class="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-slate-100 dark:bg-slate-800 border border-border-light dark:border-slate-700 pl-2 pr-3"><span class="material-icons text-slate-600 dark:text-slate-300 text-[18px]">group</span><p class="text-text-main dark:text-slate-200 text-xs font-medium">${ssrInterpolate((_f = unref(selectedVehicle)) == null ? void 0 : _f.capacidad_pasajeros)} ${ssrInterpolate(unref(t)("vehicles.seats"))}</p></div><div class="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-slate-100 dark:bg-slate-800 border border-border-light dark:border-slate-700 pl-2 pr-3"><span class="material-icons text-slate-600 dark:text-slate-300 text-[18px]">luggage</span><p class="text-text-main dark:text-slate-200 text-xs font-medium">${ssrInterpolate((_g = unref(selectedVehicle)) == null ? void 0 : _g.maletas)} ${ssrInterpolate(unref(t)("vehicles.luggage"))}</p></div>`);
      if ((_h = unref(selectedVehicle)) == null ? void 0 : _h.aire_acondicionado) {
        _push(`<div class="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-slate-100 dark:bg-slate-800 border border-border-light dark:border-slate-700 pl-2 pr-3"><span class="material-icons text-slate-600 dark:text-slate-300 text-[18px]">ac_unit</span><p class="text-text-main dark:text-slate-200 text-xs font-medium">${ssrInterpolate(unref(t)("vehicles.ac"))}</p></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class="mt-2 flex items-center gap-2 text-green-600 dark:text-green-400 text-sm font-medium"><span class="material-icons text-[18px]">check_circle</span><span>${ssrInterpolate(unref(t)("reservation.free_cancellation"))}</span></div></div></div></div><div class="bg-surface-light dark:bg-surface-dark rounded-xl shadow-sm border border-border-light dark:border-slate-800 p-6"><div class="flex justify-between items-center mb-6"><h3 class="text-lg font-bold text-text-main dark:text-white">${ssrInterpolate(unref(t)("reservation.trip_details"))}</h3>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: "text-primary text-sm font-bold hover:underline"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(t)("reservation.edit_trip"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(t)("reservation.edit_trip")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div class="relative flex flex-col gap-8 pl-4 border-l-2 border-border-light dark:border-slate-700 ml-3"><div class="relative"><div class="absolute -left-[25px] top-0 bg-primary text-white rounded-full p-1 border-4 border-white dark:border-surface-dark shadow-sm"><span class="material-icons text-[16px] block">flight_takeoff</span></div><div class="flex flex-col gap-1"><p class="text-xs uppercase tracking-wide font-bold text-slate-500 dark:text-slate-400">${ssrInterpolate(unref(t)("reservation.pickup"))}</p><p class="text-text-main dark:text-white text-base font-bold">${ssrInterpolate(((_i = unref(searchParams)) == null ? void 0 : _i.pickupLocation) || unref(t)("reservation.not_specified"))}</p><p class="text-text-muted dark:text-slate-400 text-sm">${ssrInterpolate(unref(formatDate)(((_j = unref(searchParams)) == null ? void 0 : _j.pickupDate) || ""))}${ssrInterpolate(((_k = unref(searchParams)) == null ? void 0 : _k.pickupTime) ? ` \u2022 ${unref(searchParams).pickupTime}` : "")}</p></div></div><div class="relative"><div class="absolute -left-[25px] top-0 bg-slate-800 dark:bg-slate-600 text-white rounded-full p-1 border-4 border-white dark:border-surface-dark shadow-sm"><span class="material-icons text-[16px] block">flight_land</span></div><div class="flex flex-col gap-1"><p class="text-xs uppercase tracking-wide font-bold text-slate-500 dark:text-slate-400">${ssrInterpolate(unref(t)("reservation.dropoff"))}</p><p class="text-text-main dark:text-white text-base font-bold">${ssrInterpolate(((_l = unref(searchParams)) == null ? void 0 : _l.dropoffLocation) || unref(t)("reservation.not_specified"))}</p><p class="text-text-muted dark:text-slate-400 text-sm">${ssrInterpolate(unref(formatDate)(((_m = unref(searchParams)) == null ? void 0 : _m.dropoffDate) || ""))}${ssrInterpolate(((_n = unref(searchParams)) == null ? void 0 : _n.dropoffTime) ? ` \u2022 ${unref(searchParams).dropoffTime}` : "")}</p></div></div></div></div><div class="bg-surface-light dark:bg-surface-dark rounded-xl shadow-sm border border-border-light dark:border-slate-800 p-6"><h3 class="text-lg font-bold text-text-main dark:text-white mb-6">${ssrInterpolate(unref(t)("reservation.extras_coverage"))}</h3><div class="mb-8"><h4 class="text-sm font-bold text-text-main dark:text-slate-300 mb-4 uppercase tracking-wide">${ssrInterpolate(unref(t)("reservation.select_insurance"))}</h4><div class="grid grid-cols-1 md:grid-cols-1 gap-4"><div class="border border-border-light dark:border-slate-700 rounded-lg overflow-hidden"><label class="cursor-pointer relative flex flex-col p-4 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"><div class="flex justify-between items-start mb-2"><div class="flex-1"><span class="font-bold text-primary dark:text-white">${ssrInterpolate(unref(t)("reservation.insurance_a"))}</span><p class="text-xs text-slate-600 dark:text-slate-400 mt-1">${ssrInterpolate(unref(t)("reservation.insurance_a_coverage"))}</p></div><div class="flex items-center gap-3 ml-4"><span class="font-bold text-primary dark:text-white whitespace-nowrap">$0${ssrInterpolate(unref(t)("vehicles.per_day"))}</span><input${ssrIncludeBooleanAttr(ssrLooseEqual(unref(selectedInsurance), "basico")) ? " checked" : ""} value="basico" type="radio" class="text-primary focus:ring-primary accent-primary"></div></div></label>`);
      if (unref(expandedInsurance) === "basico") {
        _push(`<div class="border-t border-border-light dark:border-slate-700 px-4 py-3 bg-slate-50 dark:bg-slate-900 text-sm text-slate-700 dark:text-slate-300 whitespace-pre-line">${ssrInterpolate(unref(t)("reservation.insurance_a_details"))}</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<button class="w-full px-4 py-2 text-primary dark:text-brand-yellow text-xs font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors border-t border-border-light dark:border-slate-700">${ssrInterpolate(unref(expandedInsurance) === "basico" ? "\u25BC" : "\u25B6")} ${ssrInterpolate(unref(t)("reservation.insurance_more_info"))}</button></div><div class="border border-border-light dark:border-slate-700 rounded-lg overflow-hidden"><label class="cursor-pointer relative flex flex-col p-4 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"><div class="flex justify-between items-start mb-2"><div class="flex-1"><span class="font-bold text-primary dark:text-white">${ssrInterpolate(unref(t)("reservation.insurance_b"))}</span><p class="text-xs text-slate-600 dark:text-slate-400 mt-1">${ssrInterpolate(unref(t)("reservation.insurance_b_coverage"))}</p></div><div class="flex items-center gap-3 ml-4"><span class="font-bold text-primary dark:text-white whitespace-nowrap">$10${ssrInterpolate(unref(t)("vehicles.per_day"))}</span><input${ssrIncludeBooleanAttr(ssrLooseEqual(unref(selectedInsurance), "estandar")) ? " checked" : ""} value="estandar" type="radio" class="text-primary focus:ring-primary accent-primary"></div></div></label>`);
      if (unref(expandedInsurance) === "estandar") {
        _push(`<div class="border-t border-border-light dark:border-slate-700 px-4 py-3 bg-slate-50 dark:bg-slate-900 text-sm text-slate-700 dark:text-slate-300 whitespace-pre-line">${ssrInterpolate(unref(t)("reservation.insurance_b_details"))}</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<button class="w-full px-4 py-2 text-primary dark:text-brand-yellow text-xs font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors border-t border-border-light dark:border-slate-700">${ssrInterpolate(unref(expandedInsurance) === "estandar" ? "\u25BC" : "\u25B6")} ${ssrInterpolate(unref(t)("reservation.insurance_more_info"))}</button></div><div class="border border-border-light dark:border-slate-700 rounded-lg overflow-hidden"><label class="cursor-pointer relative flex flex-col p-4 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"><div class="flex justify-between items-start mb-2"><div class="flex-1"><span class="font-bold text-primary dark:text-white">${ssrInterpolate(unref(t)("reservation.insurance_c"))}</span><p class="text-xs text-slate-600 dark:text-slate-400 mt-1">${ssrInterpolate(unref(t)("reservation.insurance_c_coverage"))}</p></div><div class="flex items-center gap-3 ml-4"><span class="font-bold text-primary dark:text-white whitespace-nowrap">$30${ssrInterpolate(unref(t)("vehicles.per_day"))}</span><input${ssrIncludeBooleanAttr(ssrLooseEqual(unref(selectedInsurance), "premium")) ? " checked" : ""} value="premium" type="radio" class="text-primary focus:ring-primary accent-primary"></div></div></label>`);
      if (unref(expandedInsurance) === "premium") {
        _push(`<div class="border-t border-border-light dark:border-slate-700 px-4 py-3 bg-slate-50 dark:bg-slate-900 text-sm text-slate-700 dark:text-slate-300 whitespace-pre-line">${ssrInterpolate(unref(t)("reservation.insurance_c_details"))}</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<button class="w-full px-4 py-2 text-primary dark:text-brand-yellow text-xs font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors border-t border-border-light dark:border-slate-700">${ssrInterpolate(unref(expandedInsurance) === "premium" ? "\u25BC" : "\u25B6")} ${ssrInterpolate(unref(t)("reservation.insurance_more_info"))}</button></div></div></div><div><h4 class="text-sm font-bold text-text-main dark:text-slate-300 mb-4 uppercase tracking-wide">${ssrInterpolate(unref(t)("reservation.additionals"))}</h4><div class="space-y-3"><div class="flex items-center justify-between p-3 border border-border-light dark:border-slate-700 rounded-lg transition-colors hover:bg-slate-50 dark:hover:bg-slate-800"><div class="flex items-center gap-3"><input${ssrIncludeBooleanAttr(Array.isArray(unref(extras).babySeat) ? ssrLooseContain(unref(extras).babySeat, null) : unref(extras).babySeat) ? " checked" : ""} type="checkbox" class="rounded border-border-light text-primary focus:ring-primary accent-primary"><div><p class="font-medium text-text-main dark:text-white">${ssrInterpolate(unref(t)("reservation.baby_seat"))}</p><p class="text-xs text-slate-500 dark:text-slate-400">${ssrInterpolate(unref(t)("reservation.baby_seat_desc"))}</p></div></div><span class="font-bold text-primary dark:text-white">$5/${ssrInterpolate(unref(t)("vehicles.per_day").substring(1))}</span></div><div class="flex items-center justify-between p-3 border border-border-light dark:border-slate-700 rounded-lg transition-colors hover:bg-slate-50 dark:hover:bg-slate-800"><div class="flex items-center gap-3"><input${ssrIncludeBooleanAttr(Array.isArray(unref(extras).additionalDriver) ? ssrLooseContain(unref(extras).additionalDriver, null) : unref(extras).additionalDriver) ? " checked" : ""} type="checkbox" class="rounded border-border-light text-primary focus:ring-primary accent-primary"><div><p class="font-medium text-text-main dark:text-white">${ssrInterpolate(unref(t)("reservation.extra_driver"))}</p><p class="text-xs text-slate-500 dark:text-slate-400">${ssrInterpolate(unref(t)("reservation.extra_driver_desc"))}</p></div></div><span class="font-bold text-primary dark:text-white">$12/${ssrInterpolate(unref(t)("vehicles.per_day").substring(1))}</span></div></div></div></div>`);
      if (unref(extras).additionalDriver) {
        _push(`<div class="bg-surface-light dark:bg-surface-dark rounded-xl shadow-sm border border-border-light dark:border-slate-800 p-6"><h3 class="text-lg font-bold text-text-main dark:text-white mb-6">${ssrInterpolate(unref(t)("reservation.driver_info"))}</h3><form class="grid grid-cols-1 md:grid-cols-2 gap-5"><div class="flex flex-col gap-1"><label class="text-sm font-medium text-slate-700 dark:text-slate-300">${ssrInterpolate(unref(t)("reservation.driver_first_name"))}</label><input${ssrRenderAttr("value", unref(driverInfo).firstName)} class="w-full rounded-lg border border-border-light dark:border-slate-600 bg-white dark:bg-slate-800 text-text-main dark:text-white focus:border-primary focus:ring-primary"${ssrRenderAttr("placeholder", unref(t)("reservation.driver_first_name"))} type="text"></div><div class="flex flex-col gap-1"><label class="text-sm font-medium text-slate-700 dark:text-slate-300">${ssrInterpolate(unref(t)("reservation.driver_last_name"))}</label><input${ssrRenderAttr("value", unref(driverInfo).lastName)} class="w-full rounded-lg border border-border-light dark:border-slate-600 bg-white dark:bg-slate-800 text-text-main dark:text-white focus:border-primary focus:ring-primary"${ssrRenderAttr("placeholder", unref(t)("reservation.driver_last_name"))} type="text"></div><div class="flex flex-col gap-1"><label class="text-sm font-medium text-slate-700 dark:text-slate-300">${ssrInterpolate(unref(t)("reservation.driver_email"))}</label><input${ssrRenderAttr("value", unref(driverInfo).email)} class="w-full rounded-lg border border-border-light dark:border-slate-600 bg-white dark:bg-slate-800 text-text-main dark:text-white focus:border-primary focus:ring-primary" placeholder="email@example.com" type="email"></div><div class="flex flex-col gap-1"><label class="text-sm font-medium text-slate-700 dark:text-slate-300">${ssrInterpolate(unref(t)("reservation.driver_phone"))}</label><input${ssrRenderAttr("value", unref(driverInfo).phone)} class="w-full rounded-lg border border-border-light dark:border-slate-600 bg-white dark:bg-slate-800 text-text-main dark:text-white focus:border-primary focus:ring-primary"${ssrRenderAttr("placeholder", unref(currentLanguage) === "es" ? "+593 (99) 000-0000" : "+1 (555) 000-0000")} type="tel"></div><div class="flex items-center gap-2 col-span-1 md:col-span-2 mt-2"><input${ssrIncludeBooleanAttr(Array.isArray(unref(driverInfo).ageConfirmed) ? ssrLooseContain(unref(driverInfo).ageConfirmed, null) : unref(driverInfo).ageConfirmed) ? " checked" : ""} id="age-confirm" type="checkbox" class="rounded border-border-light text-primary focus:ring-primary accent-primary"><label class="text-sm text-slate-600 dark:text-slate-400 cursor-pointer" for="age-confirm">${ssrInterpolate(unref(t)("reservation.age_confirmation"))}</label></div></form></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class="w-full lg:w-[380px] shrink-0 lg:sticky lg:top-24 h-fit flex flex-col gap-6"><div class="bg-surface-light dark:bg-surface-dark rounded-xl shadow-lg border border-border-light dark:border-slate-800 p-6"><h3 class="text-lg font-bold text-text-main dark:text-white mb-4 pb-4 border-b border-border-light dark:border-slate-700">${ssrInterpolate(unref(t)("reservation.price_breakdown"))}</h3><div class="flex flex-col gap-3 mb-6"><div class="flex justify-between items-center text-sm"><span class="text-slate-600 dark:text-slate-300">${ssrInterpolate(unref(t)("reservation.vehicle_rental"))} (${ssrInterpolate((_o = unref(selectedVehicle)) == null ? void 0 : _o.dias)} ${ssrInterpolate(((_p = unref(selectedVehicle)) == null ? void 0 : _p.dias) === 1 ? unref(t)("vehicles.per_day").substring(1) : unref(t)("vehicles.per_day").substring(1) + "s")})</span><span class="text-text-main dark:text-white font-medium">$${ssrInterpolate(unref(vehicleRentalPrice).toFixed(2))}</span></div>`);
      if (unref(insurancePrice) > 0) {
        _push(`<div class="flex justify-between items-center text-sm"><span class="text-slate-600 dark:text-slate-300">${ssrInterpolate(unref(t)("reservation.insurance"))} (${ssrInterpolate((_q = unref(selectedVehicle)) == null ? void 0 : _q.dias)} ${ssrInterpolate(((_r = unref(selectedVehicle)) == null ? void 0 : _r.dias) === 1 ? unref(t)("vehicles.per_day").substring(1) : unref(t)("vehicles.per_day").substring(1) + "s")})</span><span class="text-text-main dark:text-white font-medium">$${ssrInterpolate(unref(insurancePrice).toFixed(2))}</span></div>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(extrasPrice) > 0) {
        _push(`<div class="flex justify-between items-center text-sm"><span class="text-slate-600 dark:text-slate-300">${ssrInterpolate(unref(t)("reservation.additionals_price"))} (${ssrInterpolate((_s = unref(selectedVehicle)) == null ? void 0 : _s.dias)} ${ssrInterpolate(((_t = unref(selectedVehicle)) == null ? void 0 : _t.dias) === 1 ? unref(t)("vehicles.per_day").substring(1) : unref(t)("vehicles.per_day").substring(1) + "s")})</span><span class="text-text-main dark:text-white font-medium">$${ssrInterpolate(unref(extrasPrice).toFixed(2))}</span></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div class="flex justify-between items-center text-sm"><span class="text-slate-600 dark:text-slate-300">${ssrInterpolate(unref(t)("reservation.taxes_fees"))}</span><span class="text-text-main dark:text-white font-medium">$${ssrInterpolate(unref(taxesPrice).toFixed(2))}</span></div><div class="flex justify-between items-center text-sm text-green-600 dark:text-green-400"><span class="font-medium">${ssrInterpolate(unref(t)("reservation.online_discount"))}</span><span class="font-medium">-$${ssrInterpolate(unref(discountPrice).toFixed(2))}</span></div></div><div class="border-t border-dashed border-border-light dark:border-slate-700 pt-4 mb-6"><div class="flex justify-between items-end"><div><p class="text-sm text-slate-500 dark:text-slate-400">${ssrInterpolate(unref(t)("reservation.summary_total_price"))}</p><p class="text-3xl font-black text-text-main dark:text-white tracking-tight">$${ssrInterpolate(unref(totalPrice).toFixed(2))}</p></div><span class="text-xs text-slate-400 dark:text-slate-500 mb-1">USD</span></div></div><button class="w-full flex cursor-pointer items-center justify-center rounded-lg h-12 px-6 bg-brand-yellow text-primary text-base font-bold shadow-md hover:bg-yellow-300 hover:shadow-lg transition-all active:scale-[0.98]">${ssrInterpolate(unref(t)("reservation.continue_reservation"))}</button><div class="mt-4 flex items-center justify-center gap-2 text-xs text-slate-400 dark:text-slate-500"><span class="material-icons text-[16px]">lock</span><span>${ssrInterpolate(unref(t)("reservation.secure_ssl"))}</span></div></div><div class="bg-primary/5 dark:bg-primary/10 rounded-xl border border-primary/20 p-5 flex items-start gap-4"><div class="bg-primary/10 dark:bg-primary/20 p-2 rounded-lg text-primary"><span class="material-icons">support_agent</span></div><div><h4 class="text-sm font-bold text-text-main dark:text-white">${ssrInterpolate(unref(t)("reservation.need_help"))}</h4><p class="text-xs text-slate-600 dark:text-slate-300 mt-1 mb-2">${ssrInterpolate(unref(t)("reservation.help_desc"))}</p><a class="text-xs font-bold text-primary hover:underline" href="#">${ssrInterpolate(unref(t)("reservation.contact_support"))}</a></div></div></div></div></div></main></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/reservas.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=reservas-C6FdajT9.mjs.map
