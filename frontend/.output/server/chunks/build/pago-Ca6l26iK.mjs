import { defineComponent, ref, computed, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderStyle, ssrIncludeBooleanAttr, ssrLooseEqual, ssrRenderAttr } from 'vue/server-renderer';
import { u as useHead, b as useLanguage, c as useRuntimeConfig } from './server.mjs';
import { u as useReservation } from './useReservation-BJCiA7Qd.mjs';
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
  __name: "pago",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: "Pago - Quitus Rent a Car",
      meta: [
        {
          name: "description",
          content: "Complete su pago de forma segura"
        }
      ]
    });
    const { formatDate } = useReservation();
    useApi();
    const { t } = useLanguage();
    const config = useRuntimeConfig();
    const searchParams = ref(null);
    const selectedVehicle = ref(null);
    ref(null);
    const isLoading = ref(false);
    const errorMessage = ref("");
    const daysCount = ref(1);
    const paymentMethod = ref("paypal");
    ref({
      name: "",
      number: "",
      expiry: "",
      cvv: ""
    });
    const promoCode = ref("");
    ref(false);
    ref("");
    const pricePerDay = ref(0);
    const insurancePrice = ref(50);
    const extrasPrice = ref(0);
    const discountPrice = ref(0);
    const totalPrice = computed(() => {
      const subtotal = pricePerDay.value * daysCount.value + insurancePrice.value + extrasPrice.value;
      const taxes = subtotal * 0.15;
      const discount = discountPrice.value;
      return subtotal + taxes - discount;
    });
    const taxesPrice = computed(() => {
      const subtotal = pricePerDay.value * daysCount.value + insurancePrice.value + extrasPrice.value;
      return subtotal * 0.12;
    });
    const getVehicleImage = (vehicle) => {
      var _a;
      if (!vehicle) return "";
      if ((_a = vehicle.imagen) == null ? void 0 : _a.url) {
        const url = vehicle.imagen.url;
        if (url.startsWith("/")) {
          return `${config.public.apiBase}${url}`;
        }
        return url;
      }
      return 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="200" height="200"%3E%3Crect fill="%23e0e0e0" width="200" height="200"/%3E%3C/svg%3E';
    };
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b, _c, _d, _e, _f, _g;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "bg-background-light dark:bg-background-dark min-h-screen flex flex-col" }, _attrs))}><main class="flex-grow layout-container flex flex-col items-center py-8 px-4 md:px-6 lg:px-40"><div class="w-full max-w-[1200px] flex flex-col gap-8"><div class="w-full"><div class="flex flex-col gap-2"><div class="flex gap-6 justify-between items-end"><p class="text-text-main dark:text-white text-base font-medium leading-normal">${ssrInterpolate(unref(t)("payment.step"))}</p><span class="text-slate-500 dark:text-slate-400 text-xs font-medium uppercase tracking-wider">${ssrInterpolate(unref(t)("payment.final"))}</span></div><div class="rounded-full bg-slate-200 dark:bg-slate-700 h-2 overflow-hidden"><div class="h-full rounded-full bg-brand-yellow transition-all duration-500" style="${ssrRenderStyle({ "width": "100%" })}"></div></div></div></div><div class="flex flex-col lg:flex-row gap-8 items-start"><div class="flex flex-col gap-6 flex-1 w-full min-w-0"><div><h1 class="text-text-main dark:text-white text-3xl md:text-4xl font-black leading-tight tracking-[-0.033em] mb-2">${ssrInterpolate(unref(t)("payment.title"))}</h1><p class="text-text-muted dark:text-slate-400 text-base font-normal leading-normal">${ssrInterpolate(unref(t)("payment.subtitle"))}</p></div><div class="bg-surface-light dark:bg-surface-dark rounded-xl shadow-sm border border-border-light dark:border-slate-800 p-6"><h3 class="text-lg font-bold mb-4 text-text-main dark:text-white">${ssrInterpolate(unref(t)("payment.method"))}</h3><div class="grid grid-cols-2 gap-4 mb-6"><label class="cursor-pointer relative"><input${ssrIncludeBooleanAttr(ssrLooseEqual(unref(paymentMethod), "paypal")) ? " checked" : ""} value="paypal" class="peer sr-only" name="payment_method" type="radio"><div class="flex flex-col items-center justify-center gap-3 rounded-lg border-2 border-border-light dark:border-slate-700 p-6 hover:bg-slate-50 dark:hover:bg-slate-800 peer-checked:border-primary peer-checked:bg-primary/5 transition-all h-full"><svg class="w-16 h-10" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9.5 7C9.5 6.72386 9.72386 6.5 10 6.5H16.5C17.3284 6.5 18 7.17157 18 8V16C18 16.8284 17.3284 17.5 16.5 17.5H10C9.72386 17.5 9.5 17.2761 9.5 17V7Z" fill="none" stroke="currentColor" stroke-width="1.5"></path><path d="M11 10H15M11 13H14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"></path><path d="M8 12H7C6.44772 12 6 11.5523 6 11V9C6 8.44772 6.44772 8 7 8H8" stroke="currentColor" stroke-width="1.5"></path></svg><span class="text-sm font-semibold text-text-main dark:text-white">${ssrInterpolate(unref(t)("payment.method_paypal"))}</span></div></label><label class="cursor-pointer relative"><input${ssrIncludeBooleanAttr(ssrLooseEqual(unref(paymentMethod), "later")) ? " checked" : ""} value="later" class="peer sr-only" name="payment_method" type="radio"><div class="flex flex-col items-center justify-center gap-3 rounded-lg border-2 border-border-light dark:border-slate-700 p-6 hover:bg-slate-50 dark:hover:bg-slate-800 peer-checked:border-primary peer-checked:bg-primary/5 transition-all h-full"><span class="material-icons text-4xl text-primary dark:text-brand-yellow">schedule</span><span class="text-sm font-semibold text-text-main dark:text-white">${ssrInterpolate(unref(t)("payment.method_later"))}</span></div></label></div></div><div class="bg-surface-light dark:bg-surface-dark rounded-xl shadow-sm border border-border-light dark:border-slate-800 px-6 py-4"><details class="group"><summary class="flex items-center justify-between cursor-pointer list-none text-primary font-bold"><span>${ssrInterpolate(unref(t)("payment.promo_code"))}</span><span class="material-icons transition-transform group-open:rotate-180">expand_more</span></summary><div class="pt-4 flex gap-2"><input${ssrRenderAttr("value", unref(promoCode))} class="flex-1 rounded-lg border border-border-light dark:border-slate-700 bg-background-light dark:bg-background-dark px-4 py-3 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary dark:text-white transition-all"${ssrRenderAttr("placeholder", unref(t)("payment.promo_input"))} type="text"><button class="bg-slate-100 dark:bg-slate-800 text-text-main dark:text-white font-bold px-6 py-2 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors" type="button">${ssrInterpolate(unref(t)("payment.apply"))}</button></div></details></div>`);
      if (unref(errorMessage)) {
        _push(`<div class="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4 text-sm text-red-600 dark:text-red-400">${ssrInterpolate(unref(errorMessage))}</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<button${ssrIncludeBooleanAttr(unref(isLoading)) ? " disabled" : ""} class="w-full flex items-center justify-center h-12 rounded-lg bg-primary hover:bg-primary/90 active:scale-95 transition-all duration-200 shadow-sm disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-base">`);
      if (!unref(isLoading)) {
        _push(`<span>${ssrInterpolate(unref(t)("payment.button"))}</span>`);
      } else {
        _push(`<span>${ssrInterpolate(unref(t)("payment.processing"))}</span>`);
      }
      _push(`</button></div><aside class="w-full lg:w-1/3"><div class="bg-surface-light dark:bg-surface-dark rounded-xl shadow-sm border border-border-light dark:border-slate-800 p-6"><h2 class="text-lg font-bold text-text-main dark:text-white mb-6">${ssrInterpolate(unref(t)("payment.summary"))}</h2><div class="mb-6 pb-6 border-b border-border-light dark:border-slate-700"><div class="aspect-video w-full bg-gray-100 rounded-lg mb-4 overflow-hidden"><img${ssrRenderAttr("src", getVehicleImage(unref(selectedVehicle)))}${ssrRenderAttr("alt", `${(_a = unref(selectedVehicle)) == null ? void 0 : _a.marca} ${(_b = unref(selectedVehicle)) == null ? void 0 : _b.modelo}`)} class="w-full h-full object-cover"></div><h3 class="font-bold text-text-main dark:text-white mb-2">${ssrInterpolate((_c = unref(selectedVehicle)) == null ? void 0 : _c.marca)} ${ssrInterpolate((_d = unref(selectedVehicle)) == null ? void 0 : _d.modelo)}</h3><p class="text-sm text-text-muted dark:text-slate-400 mb-3">${ssrInterpolate((_e = unref(selectedVehicle)) == null ? void 0 : _e.categoria)}</p><div class="space-y-2 text-sm"><div class="flex justify-between"><span class="text-text-muted dark:text-slate-400">${ssrInterpolate(unref(t)("payment.pickup"))}</span><span class="font-medium text-text-main dark:text-white">${ssrInterpolate(unref(formatDate)((_f = unref(searchParams)) == null ? void 0 : _f.pickupDate))}</span></div><div class="flex justify-between"><span class="text-text-muted dark:text-slate-400">${ssrInterpolate(unref(t)("payment.dropoff"))}</span><span class="font-medium text-text-main dark:text-white">${ssrInterpolate(unref(formatDate)((_g = unref(searchParams)) == null ? void 0 : _g.dropoffDate))}</span></div><div class="flex justify-between"><span class="text-text-muted dark:text-slate-400">${ssrInterpolate(unref(t)("payment.duration"))}</span><span class="font-medium text-text-main dark:text-white">${ssrInterpolate(unref(daysCount))} ${ssrInterpolate(unref(t)("payment.days"))}</span></div></div></div><div class="space-y-3 mb-6 pb-6 border-b border-border-light dark:border-slate-700"><div class="flex justify-between text-sm"><span class="text-text-muted dark:text-slate-400">${ssrInterpolate(unref(t)("payment.rental").replace("{days}", unref(daysCount)))}</span><span class="text-text-main dark:text-white">$${ssrInterpolate((unref(pricePerDay) * unref(daysCount)).toFixed(2))}</span></div><div class="flex justify-between text-sm"><span class="text-text-muted dark:text-slate-400">${ssrInterpolate(unref(t)("payment.insurance"))}</span><span class="text-text-main dark:text-white">$${ssrInterpolate(unref(insurancePrice).toFixed(2))}</span></div><div class="flex justify-between text-sm"><span class="text-text-muted dark:text-slate-400">${ssrInterpolate(unref(t)("payment.extras"))}</span><span class="text-text-main dark:text-white">$${ssrInterpolate(unref(extrasPrice).toFixed(2))}</span></div><div class="flex justify-between text-sm"><span class="text-text-muted dark:text-slate-400">${ssrInterpolate(unref(t)("payment.taxes"))}</span><span class="text-text-main dark:text-white">$${ssrInterpolate(unref(taxesPrice).toFixed(2))}</span></div>`);
      if (unref(discountPrice) > 0) {
        _push(`<div class="flex justify-between text-sm"><span class="text-green-600 dark:text-green-400">${ssrInterpolate(unref(t)("payment.discount"))}</span><span class="text-green-600 dark:text-green-400">-$${ssrInterpolate(unref(discountPrice).toFixed(2))}</span></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class="flex justify-between items-center"><span class="text-lg font-bold text-text-main dark:text-white">${ssrInterpolate(unref(t)("payment.total"))}</span><span class="text-3xl font-bold text-primary dark:text-brand-yellow">$${ssrInterpolate(unref(totalPrice).toFixed(2))}</span></div><div class="mt-6 pt-6 border-t border-border-light dark:border-slate-700 flex items-center gap-2 text-xs text-text-muted dark:text-slate-400"><span class="material-icons text-sm">lock</span> ${ssrInterpolate(unref(t)("payment.secure_badge"))}</div></div></aside></div></div></main></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/pago.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=pago-Ca6l26iK.mjs.map
