import { defineComponent, ref, computed, mergeProps, useSSRContext, watch, unref } from "vue";
import { ssrRenderAttrs, ssrRenderAttr, ssrInterpolate, ssrRenderClass, ssrRenderTeleport, ssrRenderList, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual, ssrRenderComponent, ssrRenderStyle } from "vue/server-renderer";
import { _ as _export_sfc, b as useLanguage, c as useRuntimeConfig, u as useHead } from "../server.mjs";
import { publicAssetsURL } from "#internal/nuxt/paths";
import "/root/quitus/frontbackquitus/frontend/node_modules/ofetch/dist/node.mjs";
import "/root/quitus/frontbackquitus/frontend/node_modules/hookable/dist/index.mjs";
import "/root/quitus/frontbackquitus/frontend/node_modules/unctx/dist/index.mjs";
import "/root/quitus/frontbackquitus/frontend/node_modules/h3/dist/index.mjs";
import "vue-router";
import "/root/quitus/frontbackquitus/frontend/node_modules/defu/dist/defu.mjs";
import "/root/quitus/frontbackquitus/frontend/node_modules/ufo/dist/index.mjs";
import "/root/quitus/frontbackquitus/frontend/node_modules/@unhead/vue/dist/index.mjs";
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "DatePickerCustom",
  __ssrInlineRender: true,
  props: {
    modelValue: {},
    label: {},
    id: {},
    minDate: { default: "" },
    maxDate: { default: "" },
    errorMessage: { default: "" }
  },
  emits: ["update:modelValue", "validate"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    ref(null);
    const showModal = ref(false);
    const tempDate = ref(props.modelValue);
    const currentMonth = ref(/* @__PURE__ */ new Date());
    const dayLabels = ["DOM", "LUN", "MAR", "MIÉ", "JUE", "VIE", "SÁB"];
    const displayValue = computed(() => {
      if (!props.modelValue) return "";
      const [year, month, day] = props.modelValue.split("-");
      return `${day}/${month}/${year}`;
    });
    const monthYear = computed(() => {
      const months = [
        "Enero",
        "Febrero",
        "Marzo",
        "Abril",
        "Mayo",
        "Junio",
        "Julio",
        "Agosto",
        "Septiembre",
        "Octubre",
        "Noviembre",
        "Diciembre"
      ];
      return `${months[currentMonth.value.getMonth()]} ${currentMonth.value.getFullYear()}`;
    });
    const getToday = () => {
      const today = /* @__PURE__ */ new Date();
      const year = today.getFullYear();
      const month = String(today.getMonth() + 1).padStart(2, "0");
      const day = String(today.getDate()).padStart(2, "0");
      return `${year}-${month}-${day}`;
    };
    const calendarDays = computed(() => {
      const year = currentMonth.value.getFullYear();
      const month = currentMonth.value.getMonth();
      const firstDay = new Date(year, month, 1);
      const lastDay = new Date(year, month + 1, 0);
      const prevLastDay = new Date(year, month, 0);
      const firstDayOfWeek = firstDay.getDay();
      const lastDateOfMonth = lastDay.getDate();
      const prevLastDate = prevLastDay.getDate();
      const days = [];
      for (let i = firstDayOfWeek - 1; i >= 0; i--) {
        const day = prevLastDate - i;
        days.push({
          day,
          date: "",
          isCurrentMonth: false,
          isSelected: false,
          isToday: false,
          isDisabled: false
        });
      }
      const today = getToday();
      for (let day = 1; day <= lastDateOfMonth; day++) {
        const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
        const isDisabled = isDateDisabled(dateStr);
        days.push({
          day,
          date: dateStr,
          isCurrentMonth: true,
          isSelected: dateStr === tempDate.value,
          isToday: dateStr === today,
          isDisabled
        });
      }
      const totalCells = days.length;
      const remainingCells = 42 - totalCells;
      for (let day = 1; day <= remainingCells; day++) {
        days.push({
          day,
          date: "",
          isCurrentMonth: false,
          isSelected: false,
          isToday: false,
          isDisabled: false
        });
      }
      return days;
    });
    const isDateDisabled = (date) => {
      if (props.minDate && date < props.minDate) {
        return true;
      }
      if (props.maxDate && date > props.maxDate) {
        return true;
      }
      return false;
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "w-full min-w-0" }, _attrs))} data-v-5fc9d63b><label${ssrRenderAttr("for", __props.id)} class="block text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300 mb-2" data-v-5fc9d63b>${ssrInterpolate(__props.label)}</label><button type="button" class="${ssrRenderClass([
        "block w-full rounded-xl border-2 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-md focus:ring-2 focus:ring-brand-yellow text-xs sm:text-sm py-3 px-4 transition-colors duration-200 cursor-pointer font-medium text-left",
        __props.errorMessage ? "border-red-500 dark:border-red-500 focus:border-red-500" : "border-slate-300 focus:border-brand-yellow"
      ])}" data-v-5fc9d63b>`);
      if (__props.modelValue) {
        _push(`<span class="font-semibold text-slate-900 dark:text-slate-100" data-v-5fc9d63b>${ssrInterpolate(displayValue.value)}</span>`);
      } else {
        _push(`<span class="text-slate-500 dark:text-slate-400" data-v-5fc9d63b>Seleccionar fecha</span>`);
      }
      _push(`</button><input${ssrRenderAttr("id", __props.id)} type="date"${ssrRenderAttr("value", __props.modelValue)}${ssrRenderAttr("min", __props.minDate)}${ssrRenderAttr("max", __props.maxDate)} class="hidden" data-v-5fc9d63b>`);
      ssrRenderTeleport(_push, (_push2) => {
        if (showModal.value) {
          _push2(`<div class="fixed inset-0 z-50" data-v-5fc9d63b><div class="absolute inset-0 bg-black/50" data-v-5fc9d63b></div><div class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 w-96" data-v-5fc9d63b><div class="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl overflow-hidden" data-v-5fc9d63b><div class="bg-gradient-to-r from-primary to-primary/80 dark:from-slate-800 dark:to-slate-700 px-6 py-4" data-v-5fc9d63b><div class="flex items-center justify-between mb-2" data-v-5fc9d63b><button type="button" class="text-white hover:bg-white/20 p-2 rounded transition" data-v-5fc9d63b><span class="material-icons" data-v-5fc9d63b>chevron_left</span></button><h3 class="text-white font-bold text-lg" data-v-5fc9d63b>${ssrInterpolate(monthYear.value)}</h3><button type="button" class="text-white hover:bg-white/20 p-2 rounded transition" data-v-5fc9d63b><span class="material-icons" data-v-5fc9d63b>chevron_right</span></button></div></div><div class="p-6" data-v-5fc9d63b><div class="grid grid-cols-7 gap-2 mb-2" data-v-5fc9d63b><!--[-->`);
          ssrRenderList(dayLabels, (day) => {
            _push2(`<div class="text-center text-xs font-bold text-slate-500 dark:text-slate-400 py-2" data-v-5fc9d63b>${ssrInterpolate(day)}</div>`);
          });
          _push2(`<!--]--></div><div class="grid grid-cols-7 gap-2" data-v-5fc9d63b><!--[-->`);
          ssrRenderList(calendarDays.value, (day) => {
            _push2(`<button type="button"${ssrIncludeBooleanAttr(!day.isCurrentMonth || day.isDisabled) ? " disabled" : ""} class="${ssrRenderClass([
              "py-2 px-1 rounded-lg text-xs sm:text-sm font-medium transition",
              !day.isCurrentMonth ? "text-slate-300 dark:text-slate-600 cursor-default" : day.isDisabled ? "text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-slate-800 cursor-not-allowed" : day.isSelected ? "bg-brand-yellow text-primary font-bold shadow-lg" : day.isToday ? "border-2 border-brand-yellow text-primary font-bold" : "bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 hover:bg-slate-200 dark:hover:bg-slate-700"
            ])}" data-v-5fc9d63b>${ssrInterpolate(day.day)}</button>`);
          });
          _push2(`<!--]--></div></div><div class="flex gap-2 px-6 py-4 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800" data-v-5fc9d63b><button type="button" class="flex-1 px-4 py-3 bg-slate-300 dark:bg-slate-700 text-slate-900 dark:text-white font-semibold rounded-lg hover:bg-slate-400 dark:hover:bg-slate-600 transition active:bg-slate-500" data-v-5fc9d63b> Cancelar </button><button${ssrIncludeBooleanAttr(!tempDate.value) ? " disabled" : ""} type="button" class="${ssrRenderClass([
            "flex-1 px-4 py-3 font-semibold rounded-lg transition",
            tempDate.value ? "bg-brand-yellow hover:bg-yellow-300 text-primary active:bg-yellow-400 cursor-pointer" : "bg-gray-300 text-gray-500 cursor-not-allowed"
          ])}" data-v-5fc9d63b> Aceptar </button></div></div></div></div>`);
        } else {
          _push2(`<!---->`);
        }
      }, "body", false, _parent);
      if (__props.errorMessage) {
        _push(`<p class="text-xs text-red-600 dark:text-red-400 mt-1 font-medium" data-v-5fc9d63b>${ssrInterpolate(__props.errorMessage)}</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
    };
  }
});
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/DatePickerCustom.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const __nuxt_component_0 = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["__scopeId", "data-v-5fc9d63b"]]);
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "TimePickerModal",
  __ssrInlineRender: true,
  props: {
    modelValue: {},
    label: {},
    minTime: { default: "00:00" },
    isToday: { type: Boolean, default: false },
    currentTime: { default: "00:00" }
  },
  emits: ["update:modelValue"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const { currentLanguage } = useLanguage();
    const isOpen = ref(false);
    const scrollContainer = ref(null);
    const selectedTime = ref(props.modelValue);
    const allTimes = computed(() => {
      const times = [];
      for (let hour = 0; hour < 24; hour++) {
        for (let minute of [0, 30]) {
          const h = String(hour).padStart(2, "0");
          const m = String(minute).padStart(2, "0");
          times.push(`${h}:${m}`);
        }
      }
      return times;
    });
    const availableTimes = computed(() => {
      if (!props.isToday) {
        return allTimes.value;
      }
      return allTimes.value.filter((time) => time >= props.currentTime);
    });
    const isTimeDisabled = (time) => {
      if (!props.isToday) {
        return false;
      }
      return time < props.currentTime;
    };
    watch(() => props.modelValue, (newValue) => {
      if (newValue) {
        selectedTime.value = newValue;
      }
    });
    watch(isOpen, (open) => {
      if (open && scrollContainer.value) {
        setTimeout(() => {
          const firstAvailableButton = scrollContainer.value?.querySelector(".available-time");
          if (firstAvailableButton) {
            firstAvailableButton.scrollIntoView({ behavior: "smooth", block: "nearest" });
          }
        }, 100);
      }
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "time-picker-wrapper" }, _attrs))} data-v-95949a7e><div class="relative" data-v-95949a7e><label class="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2" data-v-95949a7e>${ssrInterpolate(__props.label)}</label><button type="button" class="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-lg text-slate-900 dark:text-slate-100 font-medium text-sm text-center hover:border-brand-yellow focus:border-brand-yellow focus:ring-brand-yellow transition-all duration-300 focus:outline-none focus:ring-1 shadow-sm" data-v-95949a7e>${ssrInterpolate(selectedTime.value || "-- : --")}</button></div>`);
      ssrRenderTeleport(_push, (_push2) => {
        if (isOpen.value) {
          _push2(`<div class="fixed inset-0 z-50" data-v-95949a7e><div class="absolute inset-0 bg-black/50" data-v-95949a7e></div><div class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 w-80" data-v-95949a7e><div class="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl overflow-hidden" data-v-95949a7e><div class="bg-gradient-to-r from-primary to-primary/80 dark:from-slate-800 dark:to-slate-700 px-6 py-4" data-v-95949a7e><h3 class="text-white font-bold text-lg" data-v-95949a7e>${ssrInterpolate(unref(currentLanguage) === "es" ? "Seleccionar hora" : "Select time")}</h3><p class="text-white/80 text-sm mt-1" data-v-95949a7e>${ssrInterpolate(unref(currentLanguage) === "es" ? "Elige una hora disponible" : "Choose an available time")}</p></div><div class="p-4" data-v-95949a7e><div class="grid grid-cols-4 gap-2 max-h-40 overflow-y-auto pr-2" data-v-95949a7e><!--[-->`);
          ssrRenderList(availableTimes.value, (time) => {
            _push2(`<button${ssrIncludeBooleanAttr(isTimeDisabled(time)) ? " disabled" : ""} class="${ssrRenderClass([{
              "selected-time": selectedTime.value === time,
              "disabled-time": isTimeDisabled(time),
              "available-time": !isTimeDisabled(time) && selectedTime.value !== time
            }, "time-button"])}" type="button"${ssrRenderAttr("title", isTimeDisabled(time) ? unref(currentLanguage) === "es" ? "Hora no disponible" : "Time not available" : time)} data-v-95949a7e><span class="flex items-center justify-center gap-1" data-v-95949a7e>${ssrInterpolate(time)} `);
            if (isTimeDisabled(time)) {
              _push2(`<span class="material-icons text-xs" data-v-95949a7e>lock</span>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</span></button>`);
          });
          _push2(`<!--]--></div></div>`);
          if (__props.isToday) {
            _push2(`<div class="bg-slate-50 dark:bg-slate-800 px-6 py-3 border-t border-slate-200 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-400" data-v-95949a7e><span class="font-semibold text-primary dark:text-slate-300" data-v-95949a7e>${ssrInterpolate(unref(currentLanguage) === "es" ? "Hora actual" : "Current time")}: <span class="text-primary dark:text-blue-400 font-bold" data-v-95949a7e>${ssrInterpolate(__props.currentTime)}</span></span></div>`);
          } else {
            _push2(`<!---->`);
          }
          _push2(`<div class="flex gap-2 px-6 py-4 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800" data-v-95949a7e><button type="button" class="flex-1 px-4 py-2 bg-slate-300 dark:bg-slate-700 text-slate-900 dark:text-white font-semibold rounded-lg hover:bg-slate-400 dark:hover:bg-slate-600 transition" data-v-95949a7e>${ssrInterpolate(unref(currentLanguage) === "es" ? "Cancelar" : "Cancel")}</button><button${ssrIncludeBooleanAttr(!selectedTime.value) ? " disabled" : ""} type="button" class="flex-1 px-4 py-2 bg-brand-yellow hover:bg-yellow-300 disabled:bg-gray-300 text-primary font-semibold rounded-lg transition" data-v-95949a7e>${ssrInterpolate(unref(currentLanguage) === "es" ? "Aceptar" : "Accept")}</button></div></div></div></div>`);
        } else {
          _push2(`<!---->`);
        }
      }, "body", false, _parent);
      _push(`</div>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/TimePickerModal.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const __nuxt_component_1 = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-95949a7e"]]);
const _imports_0 = publicAssetsURL("/images/cotopaxi.jpg");
const _imports_1 = publicAssetsURL("/images/playa-de-san-lorenzo.jpg");
const _imports_2 = publicAssetsURL("/images/yambo-turismo-ec.jpg");
const useTimeValidation = () => {
  const { currentLanguage } = useLanguage();
  const getTimeValidationMessage = (minTime, selectedTime) => {
    if (!minTime || !selectedTime) return null;
    if (selectedTime < minTime) {
      const lang = currentLanguage.value;
      if (lang === "es") {
        return `La hora debe ser ${minTime} o posterior`;
      } else {
        const [hours, minutes] = minTime.split(":");
        const hour = parseInt(hours, 10);
        const ampm = hour >= 12 ? "pm" : "am";
        const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
        const displayMinutes = minutes.padStart(2, "0");
        return `value must be ${displayHour}:${displayMinutes} ${ampm} or later`;
      }
    }
    return null;
  };
  const formatTimeForDisplay = (time, lang) => {
    if (!time) return "";
    const language = lang || currentLanguage.value;
    const [hours, minutes] = time.split(":");
    const hour = parseInt(hours, 10);
    if (language === "es") {
      const ampm = hour >= 12 ? "pm" : "am";
      const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
      return `${displayHour}:${minutes} ${ampm}`;
    } else {
      return time;
    }
  };
  const validateTimeInput = (selectedTime, minTime) => {
    if (!minTime || !selectedTime) return true;
    return selectedTime >= minTime;
  };
  const getValidationError = (minTime, selectedTime) => {
    const lang = currentLanguage.value;
    if (lang === "es") {
      return `La hora debe ser ${minTime} o posterior`;
    } else {
      const [hours, minutes] = minTime.split(":");
      const hour = parseInt(hours, 10);
      const ampm = hour >= 12 ? "pm" : "am";
      const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
      const displayMinutes = minutes.padStart(2, "0");
      return `Value must be ${displayHour}:${displayMinutes} ${ampm} or later`;
    }
  };
  return {
    getTimeValidationMessage,
    formatTimeForDisplay,
    validateTimeInput,
    getValidationError
  };
};
const useGooglePlaceReviews = () => {
  const reviews = ref([]);
  const loading = ref(false);
  const error = ref(null);
  const averageRating = ref(0);
  const totalReviews = ref(0);
  const fetchReviews = async (placeId, apiKey) => {
    loading.value = true;
    error.value = null;
    try {
      const config2 = useRuntimeConfig();
      const apiBase = config2.public.apiBase;
      console.log("Attempting to fetch Google reviews from:", `${apiBase}/api/google-places-reviews`);
      console.log("Place ID:", placeId);
      console.log("API Key present:", !!apiKey);
      const url = apiKey ? `${apiBase}/api/google-places-reviews?placeId=${placeId}&apiKey=${apiKey}` : `${apiBase}/api/google-places-reviews?placeId=${placeId}`;
      const response = await fetch(url);
      if (!response.ok) {
        console.warn(`API returned status ${response.statusText}, trying fallback...`);
        await loadFallbackReviews();
        return;
      }
      const data = await response.json();
      console.log("API Response:", data);
      if (data.error) {
        console.warn("API Error:", data.error);
        await loadFallbackReviews();
        return;
      }
      reviews.value = data.data || [];
      averageRating.value = data.rating || 4.8;
      totalReviews.value = data.user_ratings_total || reviews.value.length || 142;
      reviews.value.sort((a, b) => {
        return new Date(b.publishTime).getTime() - new Date(a.publishTime).getTime();
      });
      console.log(`Successfully fetched ${reviews.value.length} reviews from Google Places API`);
    } catch (err) {
      console.error("Error fetching reviews:", err);
      error.value = err.message || "Error al obtener reseñas";
      await loadFallbackReviews();
    } finally {
      loading.value = false;
    }
  };
  const loadFallbackReviews = async () => {
    console.log("Loading fallback/demo reviews...");
    reviews.value = [
      {
        id: "1",
        author: "Juan Carlos Morales",
        rating: 5,
        text: "Excelente servicio, vehículos en perfecto estado y muy competitivos en precio. El personal es muy atento. Definitivamente volveré a alquilar aquí.",
        publishTime: new Date(Date.now() - 5 * 24 * 60 * 60 * 1e3).toISOString()
      },
      {
        id: "2",
        author: "María González López",
        rating: 5,
        text: "Proceso de renta muy sencillo, rápido y sin trámites innecesarios. Los vehículos están limpios y bien mantenidos. Muy recomendado.",
        publishTime: new Date(Date.now() - 8 * 24 * 60 * 60 * 1e3).toISOString()
      },
      {
        id: "3",
        author: "Roberto Díaz",
        rating: 5,
        text: "Servicio al cliente 24/7 muy responsivo. Tuve una consulta y me respondieron inmediatamente. La flota es moderna y los precios son justos.",
        publishTime: new Date(Date.now() - 12 * 24 * 60 * 60 * 1e3).toISOString()
      },
      {
        id: "4",
        author: "Catalina Reyes",
        rating: 5,
        text: "Buena experiencia en general. Los vehículos están bien cuidados y el personal es profesional. Las tarifas son competitivas.",
        publishTime: new Date(Date.now() - 15 * 24 * 60 * 60 * 1e3).toISOString()
      },
      {
        id: "5",
        author: "Fernando Mendez",
        rating: 4,
        text: "Muy buena opción para rentar auto en Quito. Recomiendo ampliamente a Quitus Rent a Car.",
        publishTime: new Date(Date.now() - 20 * 24 * 60 * 60 * 1e3).toISOString()
      }
    ];
    averageRating.value = 4.8;
    totalReviews.value = 142;
    console.log("Fallback reviews loaded successfully");
  };
  const formatRelativeTime = (dateString, lang = "es") => {
    const date = new Date(dateString);
    const now = /* @__PURE__ */ new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffDays = Math.floor(diffMs / (1e3 * 60 * 60 * 24));
    const diffHours = Math.floor(diffMs / (1e3 * 60 * 60));
    const diffMinutes = Math.floor(diffMs / (1e3 * 60));
    if (lang === "en") {
      if (diffMinutes < 60) {
        return `${diffMinutes} minute${diffMinutes !== 1 ? "s" : ""} ago`;
      } else if (diffHours < 24) {
        return `${diffHours} hour${diffHours !== 1 ? "s" : ""} ago`;
      } else if (diffDays < 7) {
        return `${diffDays} day${diffDays !== 1 ? "s" : ""} ago`;
      } else if (diffDays < 30) {
        const weeks = Math.floor(diffDays / 7);
        return `${weeks} week${weeks !== 1 ? "s" : ""} ago`;
      } else if (diffDays < 365) {
        const months = Math.floor(diffDays / 30);
        return `${months} month${months !== 1 ? "s" : ""} ago`;
      } else {
        const years = Math.floor(diffDays / 365);
        return `${years} year${years !== 1 ? "s" : ""} ago`;
      }
    } else {
      if (diffMinutes < 60) {
        return `Hace ${diffMinutes} minuto${diffMinutes !== 1 ? "s" : ""}`;
      } else if (diffHours < 24) {
        return `Hace ${diffHours} hora${diffHours !== 1 ? "s" : ""}`;
      } else if (diffDays < 7) {
        return `Hace ${diffDays} día${diffDays !== 1 ? "s" : ""}`;
      } else if (diffDays < 30) {
        const weeks = Math.floor(diffDays / 7);
        return `Hace ${weeks} semana${weeks !== 1 ? "s" : ""}`;
      } else if (diffDays < 365) {
        const months = Math.floor(diffDays / 30);
        return `Hace ${months} mes${months !== 1 ? "es" : ""}`;
      } else {
        const years = Math.floor(diffDays / 365);
        return `Hace ${years} año${years !== 1 ? "s" : ""}`;
      }
    }
  };
  const getInitials = (name) => {
    return name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);
  };
  const getAvatarColor = (name) => {
    const colors = [
      "#FF6B6B",
      "#4ECDC4",
      "#45B7D1",
      "#FFA07A",
      "#98D8C8",
      "#F7DC6F",
      "#BB8FCE",
      "#85C1E2"
    ];
    const hash = name.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
    return colors[hash % colors.length];
  };
  const displayedReviews = computed(() => reviews.value.slice(0, 3));
  return {
    reviews,
    loading,
    error,
    averageRating,
    totalReviews,
    displayedReviews,
    fetchReviews,
    formatRelativeTime,
    getInitials,
    getAvatarColor
  };
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    const { currentLanguage, t } = useLanguage();
    const { getValidationError } = useTimeValidation();
    const {
      displayedReviews,
      averageRating: googleAverageRating,
      totalReviews: totalReviewsCount,
      loading: reviewsLoading,
      formatRelativeTime,
      getInitials,
      getAvatarColor
    } = useGooglePlaceReviews();
    useHead({
      title: "Inicio - Quitus Rent a Car",
      meta: [
        {
          name: "description",
          content: "Renta de vehículos en Ecuador - Precios transparentes, flota moderna y soporte 24/7"
        }
      ]
    });
    const searchForm = ref({
      pickupLocation: "",
      dropoffLocation: "",
      pickupDate: "",
      pickupTime: "",
      dropoffDate: "",
      dropoffTime: ""
    });
    const pickupTimeError = ref("");
    const pickupDateError = ref("");
    const dropoffDateError = ref("");
    const heroImages = ref([
      {
        title: "Viajes por el Mar",
        url: "https://apiquitus.wappiad.com/uploads/traveling_with_off_road_car_3223093d24.jpg"
      },
      {
        title: "Aventuras en Carretera",
        url: "https://apiquitus.wappiad.com/uploads/Gemini_Generated_Image_rpnl2irpnl2irpnl_39f009e3c8.png"
      },
      {
        title: "Viajes Épicos",
        url: "https://apiquitus.wappiad.com/uploads/couple_summer_having_relaxing_picnic_day_together_15b60b2a9e.jpg"
      }
    ]);
    const currentImageIndex = ref(0);
    const today = computed(() => {
      const now = /* @__PURE__ */ new Date();
      const ecuadorTime = new Date(now.getTime() + now.getTimezoneOffset() * 6e4 - 5 * 60 * 6e4);
      const year = ecuadorTime.getFullYear();
      const month = String(ecuadorTime.getMonth() + 1).padStart(2, "0");
      const day = String(ecuadorTime.getDate()).padStart(2, "0");
      return `${year}-${month}-${day}`;
    });
    const currentTimeEcuador = computed(() => {
      const now = /* @__PURE__ */ new Date();
      const ecuadorTime = new Date(now.getTime() + now.getTimezoneOffset() * 6e4 - 5 * 60 * 6e4);
      const hours = String(ecuadorTime.getHours()).padStart(2, "0");
      const minutes = String(ecuadorTime.getMinutes()).padStart(2, "0");
      return `${hours}:${minutes}`;
    });
    const minPickupTime = computed(() => {
      if (searchForm.value.pickupDate === today.value) {
        return currentTimeEcuador.value;
      }
      return "00:00";
    });
    const suvVehicles = ref([]);
    const luxuryVehicles = ref([]);
    const suvCarouselIndex = ref(0);
    const luxuryCarouselIndex = ref(0);
    const config = useRuntimeConfig();
    const displayedSuvVehicles = computed(() => {
      if (suvVehicles.value.length === 0) return [];
      const items = [];
      for (let i = 0; i < 3 && i < suvVehicles.value.length; i++) {
        items.push(suvVehicles.value[(suvCarouselIndex.value + i) % suvVehicles.value.length]);
      }
      return items;
    });
    const displayedLuxuryVehicles = computed(() => {
      if (luxuryVehicles.value.length === 0) return [];
      const items = [];
      for (let i = 0; i < 3 && i < luxuryVehicles.value.length; i++) {
        items.push(luxuryVehicles.value[(luxuryCarouselIndex.value + i) % luxuryVehicles.value.length]);
      }
      return items;
    });
    const googleTotalReviews = computed(() => totalReviewsCount.value || 0);
    const displayedGoogleReviews = computed(() => displayedReviews.value);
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
    const getReviewInitials = (name) => {
      return getInitials(name);
    };
    const getReviewAvatarColor = (name) => {
      return getAvatarColor(name);
    };
    const formatReviewTime = (dateString) => {
      return formatRelativeTime(dateString, currentLanguage.value === "es" ? "es" : "en");
    };
    const validatePickupTimeInput = () => {
      if (searchForm.value.pickupDate === today.value && searchForm.value.pickupTime) {
        if (searchForm.value.pickupTime < currentTimeEcuador.value) {
          pickupTimeError.value = getValidationError(currentTimeEcuador.value, searchForm.value.pickupTime);
        } else {
          pickupTimeError.value = "";
        }
      } else {
        pickupTimeError.value = "";
      }
    };
    const handlePickupDateValidate = () => {
      if (searchForm.value.pickupDate && searchForm.value.pickupDate < today.value) {
        pickupDateError.value = currentLanguage.value === "es" ? "No puedes seleccionar una fecha anterior a hoy" : "You cannot select a date before today";
        searchForm.value.pickupDate = today.value;
        console.warn("⚠️ iOS Safari: Attempted to select past date, resetting to today");
      } else {
        pickupDateError.value = "";
      }
      if (searchForm.value.dropoffDate && searchForm.value.dropoffDate >= searchForm.value.pickupDate) {
        dropoffDateError.value = "";
      }
      validatePickupTimeInput();
    };
    const handleDropoffDateValidate = () => {
      if (!searchForm.value.pickupDate) {
        dropoffDateError.value = currentLanguage.value === "es" ? "Selecciona primero la fecha de retiro" : "Please select pickup date first";
        return;
      }
      if (searchForm.value.dropoffDate && searchForm.value.dropoffDate < searchForm.value.pickupDate) {
        dropoffDateError.value = currentLanguage.value === "es" ? "La fecha de entrega debe ser igual o posterior a la de retiro" : "Dropoff date must be after or equal to pickup date";
        searchForm.value.dropoffDate = searchForm.value.pickupDate;
        console.warn("⚠️ iOS Safari: Dropoff date before pickup, resetting");
      } else {
        dropoffDateError.value = "";
      }
    };
    watch(() => searchForm.value.pickupDate, () => {
      handlePickupDateValidate();
    }, { immediate: false });
    watch(() => searchForm.value.dropoffDate, () => {
      handleDropoffDateValidate();
    }, { immediate: false });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_DatePickerCustom = __nuxt_component_0;
      const _component_TimePickerModal = __nuxt_component_1;
      _push(`<div${ssrRenderAttrs(_attrs)} data-v-c68b8436><div class="relative w-full h-[650px] flex items-center justify-center overflow-hidden bg-primary" data-v-c68b8436><div class="absolute inset-0 w-full h-full" data-v-c68b8436>`);
      if (heroImages.value[currentImageIndex.value]) {
        _push(`<img${ssrRenderAttr("src", heroImages.value[currentImageIndex.value].url)}${ssrRenderAttr("alt", heroImages.value[currentImageIndex.value].title)} class="absolute inset-0 w-full h-full object-cover" loading="eager" data-v-c68b8436>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div class="absolute inset-0 w-full h-full bg-gradient-to-r from-primary/80 to-primary/40 dark:from-black/70 dark:to-black/30" data-v-c68b8436></div></div><div class="relative z-20 w-full px-4 flex items-center justify-center" data-v-c68b8436><div class="text-center max-w-5xl" data-v-c68b8436><h1 class="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 drop-shadow-2xl tracking-tight leading-tight text-center" data-v-c68b8436>${ssrInterpolate(unref(currentLanguage) === "es" ? "Descubre Ecuador con" : "Discover Ecuador with")} <br data-v-c68b8436><span class="text-brand-yellow inline-block mt-3" data-v-c68b8436>Quitus Rent a Car</span></h1><p class="text-lg md:text-xl lg:text-2xl text-slate-100 font-medium text-center drop-shadow-lg" data-v-c68b8436>${ssrInterpolate(unref(t)("home.description"))}</p></div></div><button class="absolute left-8 top-1/2 transform -translate-y-1/2 z-30 bg-white/30 hover:bg-white/60 text-white p-3 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-110"${ssrRenderAttr("aria-label", unref(currentLanguage) === "es" ? "Imagen anterior" : "Previous image")} type="button" data-v-c68b8436><span class="material-icons text-2xl" data-v-c68b8436>chevron_left</span></button><button class="absolute right-8 top-1/2 transform -translate-y-1/2 z-30 bg-white/30 hover:bg-white/60 text-white p-3 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-110"${ssrRenderAttr("aria-label", unref(currentLanguage) === "es" ? "Imagen siguiente" : "Next image")} type="button" data-v-c68b8436><span class="material-icons text-2xl" data-v-c68b8436>chevron_right</span></button></div><div class="relative w-full mx-auto px-3 sm:px-4 md:px-6 lg:px-8 -mt-20 sm:-mt-32 md:-mt-48 z-20 mb-12 sm:mb-20 max-w-7xl" data-v-c68b8436><div class="bg-surface-light dark:bg-surface-dark rounded-xl sm:rounded-2xl shadow-2xl p-4 sm:p-6 md:p-8 border-t-4 sm:border-t-8 border-brand-yellow" data-v-c68b8436><h2 class="text-xl sm:text-2xl font-bold text-primary dark:text-brand-yellow mb-4 sm:mb-6 flex items-center gap-2" data-v-c68b8436><span class="material-icons text-xl sm:text-2xl" data-v-c68b8436>directions_car</span> ${ssrInterpolate(unref(t)("home.book_vehicle"))}</h2><form data-v-c68b8436><div class="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 mb-4 sm:mb-5" data-v-c68b8436><div data-v-c68b8436><label class="block text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300 mb-2" for="pickup-location" data-v-c68b8436>${ssrInterpolate(unref(t)("home.pickup_location"))}</label><select class="block w-full rounded-xl border-2 border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-md focus:border-brand-yellow focus:ring-2 focus:ring-brand-yellow text-xs sm:text-sm py-3 px-3 font-medium appearance-none cursor-pointer" id="pickup-location" data-v-c68b8436><option value="" data-v-c68b8436${ssrIncludeBooleanAttr(Array.isArray(searchForm.value.pickupLocation) ? ssrLooseContain(searchForm.value.pickupLocation, "") : ssrLooseEqual(searchForm.value.pickupLocation, "")) ? " selected" : ""}>${ssrInterpolate(unref(t)("home.select_location"))}</option><option data-v-c68b8436${ssrIncludeBooleanAttr(Array.isArray(searchForm.value.pickupLocation) ? ssrLooseContain(searchForm.value.pickupLocation, null) : ssrLooseEqual(searchForm.value.pickupLocation, null)) ? " selected" : ""}>Aeropuerto Mariscal Sucre (UIO)</option><option data-v-c68b8436${ssrIncludeBooleanAttr(Array.isArray(searchForm.value.pickupLocation) ? ssrLooseContain(searchForm.value.pickupLocation, null) : ssrLooseEqual(searchForm.value.pickupLocation, null)) ? " selected" : ""}>Quito Norte</option><option data-v-c68b8436${ssrIncludeBooleanAttr(Array.isArray(searchForm.value.pickupLocation) ? ssrLooseContain(searchForm.value.pickupLocation, null) : ssrLooseEqual(searchForm.value.pickupLocation, null)) ? " selected" : ""}>Quito Centro</option><option data-v-c68b8436${ssrIncludeBooleanAttr(Array.isArray(searchForm.value.pickupLocation) ? ssrLooseContain(searchForm.value.pickupLocation, null) : ssrLooseEqual(searchForm.value.pickupLocation, null)) ? " selected" : ""}>Quito Sur</option></select></div><div data-v-c68b8436><label class="block text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300 mb-2" for="dropoff-location" data-v-c68b8436>${ssrInterpolate(unref(t)("home.dropoff_location"))}</label><select class="block w-full rounded-xl border-2 border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-md focus:border-brand-yellow focus:ring-2 focus:ring-brand-yellow text-xs sm:text-sm py-3 px-3 font-medium appearance-none cursor-pointer" id="dropoff-location" data-v-c68b8436><option value="" data-v-c68b8436${ssrIncludeBooleanAttr(Array.isArray(searchForm.value.dropoffLocation) ? ssrLooseContain(searchForm.value.dropoffLocation, "") : ssrLooseEqual(searchForm.value.dropoffLocation, "")) ? " selected" : ""}>${ssrInterpolate(unref(t)("home.same_as_pickup"))}</option><option data-v-c68b8436${ssrIncludeBooleanAttr(Array.isArray(searchForm.value.dropoffLocation) ? ssrLooseContain(searchForm.value.dropoffLocation, null) : ssrLooseEqual(searchForm.value.dropoffLocation, null)) ? " selected" : ""}>Aeropuerto Mariscal Sucre (UIO)</option><option data-v-c68b8436${ssrIncludeBooleanAttr(Array.isArray(searchForm.value.dropoffLocation) ? ssrLooseContain(searchForm.value.dropoffLocation, null) : ssrLooseEqual(searchForm.value.dropoffLocation, null)) ? " selected" : ""}>Quito Norte</option><option data-v-c68b8436${ssrIncludeBooleanAttr(Array.isArray(searchForm.value.dropoffLocation) ? ssrLooseContain(searchForm.value.dropoffLocation, null) : ssrLooseEqual(searchForm.value.dropoffLocation, null)) ? " selected" : ""}>Guayaquil</option></select></div></div><div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4" data-v-c68b8436><div data-v-c68b8436>`);
      _push(ssrRenderComponent(_component_DatePickerCustom, {
        modelValue: searchForm.value.pickupDate,
        "onUpdate:modelValue": ($event) => searchForm.value.pickupDate = $event,
        label: unref(t)("home.pickup_date"),
        id: "pickup-date",
        "min-date": today.value,
        "error-message": pickupDateError.value,
        onValidate: handlePickupDateValidate
      }, null, _parent));
      _push(`</div><div data-v-c68b8436>`);
      _push(ssrRenderComponent(_component_TimePickerModal, {
        modelValue: searchForm.value.pickupTime,
        "onUpdate:modelValue": ($event) => searchForm.value.pickupTime = $event,
        label: unref(t)("home.pickup_time"),
        "min-time": minPickupTime.value,
        "is-today": searchForm.value.pickupDate === today.value,
        "current-time": currentTimeEcuador.value
      }, null, _parent));
      if (pickupTimeError.value) {
        _push(`<p class="text-xs text-red-600 dark:text-red-400 mt-1" data-v-c68b8436>${ssrInterpolate(pickupTimeError.value)}</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div data-v-c68b8436>`);
      _push(ssrRenderComponent(_component_DatePickerCustom, {
        modelValue: searchForm.value.dropoffDate,
        "onUpdate:modelValue": ($event) => searchForm.value.dropoffDate = $event,
        label: unref(t)("home.dropoff_date"),
        id: "dropoff-date",
        "min-date": searchForm.value.pickupDate || today.value,
        "error-message": dropoffDateError.value,
        onValidate: handleDropoffDateValidate
      }, null, _parent));
      _push(`</div><div data-v-c68b8436>`);
      _push(ssrRenderComponent(_component_TimePickerModal, {
        modelValue: searchForm.value.dropoffTime,
        "onUpdate:modelValue": ($event) => searchForm.value.dropoffTime = $event,
        label: unref(t)("home.dropoff_time"),
        "current-time": "00:00"
      }, null, _parent));
      _push(`</div><div class="flex items-end" data-v-c68b8436><button type="submit" class="w-full bg-brand-yellow hover:bg-yellow-300 active:scale-95 text-primary font-extrabold py-4 px-2 sm:px-3 rounded-xl shadow-lg hover:shadow-xl transition-all transform focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-yellow flex justify-center items-center gap-1 sm:gap-2 text-xs sm:text-sm" data-v-c68b8436><span class="material-icons text-sm" data-v-c68b8436>search</span><span class="hidden sm:inline" data-v-c68b8436>${ssrInterpolate(unref(t)("home.search_button"))}</span><span class="sm:hidden" data-v-c68b8436>${ssrInterpolate(unref(t)("home.search_button"))}</span></button></div></div></form></div></div><section class="w-full mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-8 sm:py-12 max-w-7xl" data-v-c68b8436><div class="text-center mb-8 sm:mb-12" data-v-c68b8436><h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white" data-v-c68b8436>${ssrInterpolate(unref(t)("home.fleet_title"))}</h2><p class="mt-2 sm:mt-4 text-sm sm:text-lg text-slate-600 dark:text-slate-400" data-v-c68b8436>${ssrInterpolate(unref(t)("home.fleet_subtitle"))}</p></div><div class="mb-12 sm:mb-16" data-v-c68b8436><h3 class="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-4 sm:mb-6 flex items-center gap-2 sm:gap-3" data-v-c68b8436><span class="material-icons text-xl sm:text-2xl text-primary dark:text-brand-yellow" data-v-c68b8436>directions_car</span> ${ssrInterpolate(unref(currentLanguage) === "es" ? "Categoría SUV" : "SUV Category")}</h3><div class="relative" data-v-c68b8436>`);
      if (suvVehicles.value.length > 3) {
        _push(`<button class="absolute left-0 top-1/2 transform -translate-y-1/2 -ml-0 md:-ml-6 z-10 bg-primary hover:bg-primary/80 dark:bg-slate-700 dark:hover:bg-slate-600 text-white p-2 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl hidden md:block"${ssrRenderAttr("aria-label", unref(currentLanguage) === "es" ? "Vehículos anteriores" : "Previous vehicles")} type="button" data-v-c68b8436><span class="material-icons" data-v-c68b8436>chevron_left</span></button>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6 px-0 sm:px-2 md:px-4" data-v-c68b8436><!--[-->`);
      ssrRenderList(displayedSuvVehicles.value, (vehicle, index2) => {
        _push(`<div class="bg-surface-light dark:bg-surface-dark rounded-2xl shadow-lg overflow-hidden border border-slate-100 dark:border-slate-700 hover:shadow-2xl transition-all duration-300 group hover:-translate-y-1" data-v-c68b8436><div class="h-52 overflow-hidden relative bg-slate-50 dark:bg-slate-800" data-v-c68b8436><div class="w-full h-full bg-center bg-contain bg-no-repeat" style="${ssrRenderStyle({ backgroundImage: `url('${getVehicleImage(vehicle)}')` })}" data-v-c68b8436></div><div class="absolute top-4 right-4 bg-brand-yellow text-primary text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide shadow-sm" data-v-c68b8436>${ssrInterpolate(vehicle.categoria)}</div></div><div class="p-6" data-v-c68b8436><h3 class="text-xl font-bold text-slate-900 dark:text-white mb-2" data-v-c68b8436>${ssrInterpolate(vehicle.marca)} ${ssrInterpolate(vehicle.modelo)}</h3><p class="text-sm text-slate-500 dark:text-slate-400 mb-4 flex items-center gap-3" data-v-c68b8436><span class="flex items-center gap-1" data-v-c68b8436><span class="material-icons text-sm text-primary dark:text-brand-yellow" data-v-c68b8436>${ssrInterpolate(vehicle.transmision === "Manual" ? "settings" : "settings_suggest")}</span> ${ssrInterpolate(vehicle.transmision)}</span><span class="flex items-center gap-1" data-v-c68b8436><span class="material-icons text-sm text-primary dark:text-brand-yellow" data-v-c68b8436>person</span> ${ssrInterpolate(vehicle.capacidad_pasajeros)}</span>`);
        if (vehicle.aire_acondicionado) {
          _push(`<span class="flex items-center gap-1" data-v-c68b8436><span class="material-icons text-sm text-primary dark:text-brand-yellow" data-v-c68b8436>ac_unit</span> A/C </span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</p><div class="flex justify-between items-center border-t border-slate-200 dark:border-slate-700 pt-4" data-v-c68b8436><div data-v-c68b8436><span class="text-xs text-slate-500 dark:text-slate-400 block font-medium" data-v-c68b8436>${ssrInterpolate(unref(t)("home.daily_rate"))}</span><span class="text-2xl font-bold text-primary dark:text-brand-yellow" data-v-c68b8436>$${ssrInterpolate(vehicle.precio_dia)}</span></div><button class="text-primary dark:text-blue-300 font-bold hover:text-blue-700 dark:hover:text-white flex items-center gap-1 transition" data-v-c68b8436>${ssrInterpolate(unref(t)("home.view_details"))} <span class="material-icons text-sm" data-v-c68b8436>arrow_forward</span></button></div></div></div>`);
      });
      _push(`<!--]--></div>`);
      if (suvVehicles.value.length > 3) {
        _push(`<button class="absolute right-0 top-1/2 transform -translate-y-1/2 -mr-0 md:-mr-6 z-10 bg-primary hover:bg-primary/80 dark:bg-slate-700 dark:hover:bg-slate-600 text-white p-2 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl hidden md:block"${ssrRenderAttr("aria-label", unref(currentLanguage) === "es" ? "Próximos vehículos" : "Next vehicles")} type="button" data-v-c68b8436><span class="material-icons" data-v-c68b8436>chevron_right</span></button>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div>`);
      if (luxuryVehicles.value.length > 0) {
        _push(`<div data-v-c68b8436><h3 class="text-2xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-3" data-v-c68b8436><span class="material-icons text-primary dark:text-brand-yellow" data-v-c68b8436>diamond</span> ${ssrInterpolate(unref(currentLanguage) === "es" ? "Categoría Lujo" : "Luxury Category")}</h3><div class="relative" data-v-c68b8436>`);
        if (luxuryVehicles.value.length > 3) {
          _push(`<button class="absolute left-0 top-1/2 transform -translate-y-1/2 -ml-0 md:-ml-6 z-10 bg-primary hover:bg-primary/80 dark:bg-slate-700 dark:hover:bg-slate-600 text-white p-2 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl hidden md:block"${ssrRenderAttr("aria-label", unref(currentLanguage) === "es" ? "Vehículos anteriores" : "Previous vehicles")} type="button" data-v-c68b8436><span class="material-icons" data-v-c68b8436>chevron_left</span></button>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-2 md:px-4" data-v-c68b8436><!--[-->`);
        ssrRenderList(displayedLuxuryVehicles.value, (vehicle, index2) => {
          _push(`<div class="bg-surface-light dark:bg-surface-dark rounded-2xl shadow-lg overflow-hidden border border-slate-100 dark:border-slate-700 hover:shadow-2xl transition-all duration-300 group hover:-translate-y-1" data-v-c68b8436><div class="h-52 overflow-hidden relative bg-slate-50 dark:bg-slate-800" data-v-c68b8436><div class="w-full h-full bg-center bg-contain bg-no-repeat" style="${ssrRenderStyle({ backgroundImage: `url('${getVehicleImage(vehicle)}')` })}" data-v-c68b8436></div><div class="absolute top-4 right-4 bg-brand-yellow text-primary text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide shadow-sm" data-v-c68b8436>${ssrInterpolate(vehicle.categoria)}</div></div><div class="p-6" data-v-c68b8436><h3 class="text-xl font-bold text-slate-900 dark:text-white mb-2" data-v-c68b8436>${ssrInterpolate(vehicle.marca)} ${ssrInterpolate(vehicle.modelo)}</h3><p class="text-sm text-slate-500 dark:text-slate-400 mb-4 flex items-center gap-3" data-v-c68b8436><span class="flex items-center gap-1" data-v-c68b8436><span class="material-icons text-sm text-primary dark:text-brand-yellow" data-v-c68b8436>${ssrInterpolate(vehicle.transmision === "Manual" ? "settings" : "settings_suggest")}</span> ${ssrInterpolate(vehicle.transmision)}</span><span class="flex items-center gap-1" data-v-c68b8436><span class="material-icons text-sm text-primary dark:text-brand-yellow" data-v-c68b8436>person</span> ${ssrInterpolate(vehicle.capacidad_pasajeros)}</span>`);
          if (vehicle.aire_acondicionado) {
            _push(`<span class="flex items-center gap-1" data-v-c68b8436><span class="material-icons text-sm text-primary dark:text-brand-yellow" data-v-c68b8436>ac_unit</span> A/C </span>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</p><div class="flex justify-between items-center border-t border-slate-200 dark:border-slate-700 pt-4" data-v-c68b8436><div data-v-c68b8436><span class="text-xs text-slate-500 dark:text-slate-400 block font-medium" data-v-c68b8436>${ssrInterpolate(unref(t)("home.daily_rate"))}</span><span class="text-2xl font-bold text-primary dark:text-brand-yellow" data-v-c68b8436>$${ssrInterpolate(vehicle.precio_dia)}</span></div><button class="text-primary dark:text-blue-300 font-bold hover:text-blue-700 dark:hover:text-white flex items-center gap-1 transition" data-v-c68b8436>${ssrInterpolate(unref(t)("home.view_details"))} <span class="material-icons text-sm" data-v-c68b8436>arrow_forward</span></button></div></div></div>`);
        });
        _push(`<!--]--></div>`);
        if (luxuryVehicles.value.length > 3) {
          _push(`<button class="absolute right-0 top-1/2 transform -translate-y-1/2 -mr-0 md:-mr-6 z-10 bg-primary hover:bg-primary/80 dark:bg-slate-700 dark:hover:bg-slate-600 text-white p-2 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl hidden md:block"${ssrRenderAttr("aria-label", unref(currentLanguage) === "es" ? "Próximos vehículos" : "Next vehicles")} type="button" data-v-c68b8436><span class="material-icons" data-v-c68b8436>chevron_right</span></button>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</section><section class="py-16 bg-white dark:bg-background-dark" data-v-c68b8436><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" data-v-c68b8436><div class="text-center mb-12" data-v-c68b8436><h2 class="text-3xl font-bold text-slate-900 dark:text-white" data-v-c68b8436>${ssrInterpolate(unref(currentLanguage) === "es" ? "Blog" : "Blog")}</h2><p class="mt-2 text-lg text-slate-600 dark:text-slate-400" data-v-c68b8436>${ssrInterpolate(unref(currentLanguage) === "es" ? "Descubre los mejores destinos turísticos de Ecuador" : "Discover the best tourist destinations in Ecuador")}</p></div><div class="grid grid-cols-1 md:grid-cols-3 gap-8" data-v-c68b8436><div class="bg-surface-light dark:bg-surface-dark rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition transform hover:-translate-y-2" data-v-c68b8436><div class="h-48 bg-slate-200 dark:bg-slate-700 overflow-hidden" data-v-c68b8436><img${ssrRenderAttr("src", _imports_0)} alt="Cotopaxi" class="w-full h-full object-cover hover:scale-105 transition" data-v-c68b8436></div><div class="p-6" data-v-c68b8436><div class="flex items-center gap-2 mb-3" data-v-c68b8436><span class="inline-block bg-brand-yellow text-primary text-xs font-bold px-3 py-1 rounded-full" data-v-c68b8436>${ssrInterpolate(unref(currentLanguage) === "es" ? "Destinos" : "Destinations")}</span></div><h3 class="text-xl font-bold text-primary dark:text-white mb-2" data-v-c68b8436>${ssrInterpolate(unref(currentLanguage) === "es" ? "Cotopaxi: El Segundo Volcán Más Alto de Ecuador" : "Cotopaxi: Ecuador's Second Highest Volcano")}</h3><p class="text-slate-600 dark:text-slate-400 text-sm mb-4" data-v-c68b8436>${ssrInterpolate(unref(currentLanguage) === "es" ? "Explora el majestuoso volcán Cotopaxi, a solo 2 horas de Quito. Trekking, cabalgatas y vistas espectaculares de la Laguna de Limpiopungo te esperan." : "Explore the majestic Cotopaxi volcano, just 2 hours from Quito. Trekking, horseback riding and spectacular views await.")}</p><div class="flex items-center justify-between text-sm text-slate-600 dark:text-slate-400" data-v-c68b8436><span data-v-c68b8436>${ssrInterpolate(unref(currentLanguage) === "es" ? "10 de febrero" : "February 10")}</span><span class="flex items-center gap-1" data-v-c68b8436><svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" data-v-c68b8436><path d="M10 12a2 2 0 100-4 2 2 0 000 4z" data-v-c68b8436></path><path fill-rule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clip-rule="evenodd" data-v-c68b8436></path></svg> 612 </span></div></div></div><div class="bg-surface-light dark:bg-surface-dark rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition transform hover:-translate-y-2" data-v-c68b8436><div class="h-48 bg-slate-200 dark:bg-slate-700 overflow-hidden" data-v-c68b8436><img${ssrRenderAttr("src", _imports_1)} alt="San Lorenzo" class="w-full h-full object-cover hover:scale-105 transition" data-v-c68b8436></div><div class="p-6" data-v-c68b8436><div class="flex items-center gap-2 mb-3" data-v-c68b8436><span class="inline-block bg-brand-yellow text-primary text-xs font-bold px-3 py-1 rounded-full" data-v-c68b8436>${ssrInterpolate(unref(currentLanguage) === "es" ? "Destinos" : "Destinations")}</span></div><h3 class="text-xl font-bold text-primary dark:text-white mb-2" data-v-c68b8436>${ssrInterpolate(unref(currentLanguage) === "es" ? "San Lorenzo: Playas Vírgenes de la Costa" : "San Lorenzo: Virgin Beaches of the Coast")}</h3><p class="text-slate-600 dark:text-slate-400 text-sm mb-4" data-v-c68b8436>${ssrInterpolate(unref(currentLanguage) === "es" ? "Descubre las playas vírgenes de San Lorenzo en la provincia de Esmeraldas. A 8 horas de Quito, encuentra manglares, reservas ecológicas y paisajes intactos." : "Discover the virgin beaches of San Lorenzo. 8 hours from Quito, find mangroves, ecological reserves and pristine landscapes.")}</p><div class="flex items-center justify-between text-sm text-slate-600 dark:text-slate-400" data-v-c68b8436><span data-v-c68b8436>${ssrInterpolate(unref(currentLanguage) === "es" ? "12 de febrero" : "February 12")}</span><span class="flex items-center gap-1" data-v-c68b8436><svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" data-v-c68b8436><path d="M10 12a2 2 0 100-4 2 2 0 000 4z" data-v-c68b8436></path><path fill-rule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clip-rule="evenodd" data-v-c68b8436></path></svg> 489 </span></div></div></div><div class="bg-surface-light dark:bg-surface-dark rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition transform hover:-translate-y-2" data-v-c68b8436><div class="h-48 bg-slate-200 dark:bg-slate-700 overflow-hidden" data-v-c68b8436><img${ssrRenderAttr("src", _imports_2)} alt="Laguna de Yambo" class="w-full h-full object-cover hover:scale-105 transition" data-v-c68b8436></div><div class="p-6" data-v-c68b8436><div class="flex items-center gap-2 mb-3" data-v-c68b8436><span class="inline-block bg-brand-yellow text-primary text-xs font-bold px-3 py-1 rounded-full" data-v-c68b8436>${ssrInterpolate(unref(currentLanguage) === "es" ? "Destinos" : "Destinations")}</span></div><h3 class="text-xl font-bold text-primary dark:text-white mb-2" data-v-c68b8436>${ssrInterpolate(unref(currentLanguage) === "es" ? "Laguna de Yambo: Magia Andina a 1 Hora y Media" : "Laguna de Yambo: Andean Magic 1.5 Hours Away")}</h3><p class="text-slate-600 dark:text-slate-400 text-sm mb-4" data-v-c68b8436>${ssrInterpolate(unref(currentLanguage) === "es" ? "Descubre la mágica Laguna de Yambo en Cotopaxi. A solo 1 hora y 32 minutos de Quito, una joya natural con color verde esmeralda rodeada de montañas." : "Discover the magical Laguna de Yambo. Just 1.5 hours from Quito, a natural gem with emerald green water surrounded by mountains.")}</p><div class="flex items-center justify-between text-sm text-slate-600 dark:text-slate-400" data-v-c68b8436><span data-v-c68b8436>${ssrInterpolate(unref(currentLanguage) === "es" ? "13 de febrero" : "February 13")}</span><span class="flex items-center gap-1" data-v-c68b8436><svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" data-v-c68b8436><path d="M10 12a2 2 0 100-4 2 2 0 000 4z" data-v-c68b8436></path><path fill-rule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clip-rule="evenodd" data-v-c68b8436></path></svg> 542 </span></div></div></div></div></div></section><section class="bg-slate-50 dark:bg-slate-900 py-8 sm:py-12 md:py-16 px-3 sm:px-4 md:px-0" data-v-c68b8436><div class="max-w-7xl mx-auto px-2 sm:px-4 md:px-6 lg:px-8" data-v-c68b8436><div class="text-center mb-8 sm:mb-12" data-v-c68b8436><div class="inline-flex items-center justify-center mb-4 sm:mb-6 overflow-x-auto max-w-full" data-v-c68b8436><span class="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-slate-700 dark:text-white flex items-center gap-1 sm:gap-2 md:gap-3 whitespace-nowrap" data-v-c68b8436><span class="text-blue-500" data-v-c68b8436>G</span><span class="text-red-500" data-v-c68b8436>o</span><span class="text-yellow-500" data-v-c68b8436>o</span><span class="text-blue-500" data-v-c68b8436>g</span><span class="text-green-500" data-v-c68b8436>l</span><span class="text-red-500" data-v-c68b8436>e</span><span class="text-slate-800 dark:text-slate-200 font-bold" data-v-c68b8436>Reviews</span></span></div><h2 class="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4 sm:mb-6 px-2" data-v-c68b8436>${ssrInterpolate(unref(t)("home.testimonials_title"))}</h2>`);
      if (unref(reviewsLoading)) {
        _push(`<div class="flex justify-center items-center gap-2 sm:gap-3" data-v-c68b8436><svg class="animate-spin h-5 w-5 sm:h-6 sm:w-6 text-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" data-v-c68b8436><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" data-v-c68b8436></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" data-v-c68b8436></path></svg><span class="text-xs sm:text-sm text-slate-500 dark:text-slate-400" data-v-c68b8436>${ssrInterpolate(unref(currentLanguage) === "es" ? "Cargando reseñas..." : "Loading reviews...")}</span></div>`);
      } else {
        _push(`<div class="flex flex-col sm:flex-row justify-center items-center gap-2 sm:gap-3 md:gap-4 px-2" data-v-c68b8436><div class="flex gap-0.5" data-v-c68b8436><!--[-->`);
        ssrRenderList(5, (i) => {
          _push(`<span class="material-icons text-xl sm:text-2xl md:text-3xl text-yellow-400" data-v-c68b8436>${ssrInterpolate(i <= Math.round(unref(googleAverageRating)) ? "star" : "star_border")}</span>`);
        });
        _push(`<!--]--></div><span class="text-xs sm:text-sm md:text-base text-slate-600 dark:text-slate-400 font-semibold flex flex-wrap justify-center gap-1" data-v-c68b8436><span class="text-sm sm:text-base md:text-lg font-bold text-slate-900 dark:text-white" data-v-c68b8436>${ssrInterpolate(unref(googleAverageRating))}/5</span> <span class="hidden sm:inline" data-v-c68b8436>${ssrInterpolate(unref(currentLanguage) === "es" ? "basado en" : "based on")}</span> <span class="sm:hidden" data-v-c68b8436>${ssrInterpolate(unref(currentLanguage) === "es" ? "basado en" : "based on")}</span> ${ssrInterpolate(googleTotalReviews.value)}+ <span class="hidden sm:inline" data-v-c68b8436>${ssrInterpolate(unref(currentLanguage) === "es" ? "opiniones" : "reviews")}</span> <span class="sm:hidden" data-v-c68b8436>${ssrInterpolate(unref(currentLanguage) === "es" ? "opiniones" : "reviews")}</span></span></div>`);
      }
      _push(`</div>`);
      if (!unref(reviewsLoading) && displayedGoogleReviews.value.length > 0) {
        _push(`<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8" data-v-c68b8436><!--[-->`);
        ssrRenderList(displayedGoogleReviews.value, (review) => {
          _push(`<div class="flex flex-col bg-white dark:bg-surface-dark p-4 sm:p-6 md:p-8 rounded-lg sm:rounded-2xl shadow-lg border border-slate-100 dark:border-slate-700 relative min-h-full" data-v-c68b8436><span class="absolute top-3 right-3 sm:top-6 sm:right-6 text-slate-200 dark:text-slate-700 text-3xl sm:text-4xl md:text-5xl font-serif leading-none" data-v-c68b8436>&quot;</span><div class="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6" data-v-c68b8436><div class="${ssrRenderClass(`flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center font-bold text-sm sm:text-lg dark:text-white ${getReviewAvatarColor(review.author)}`)}" data-v-c68b8436>${ssrInterpolate(getReviewInitials(review.author))}</div><div class="min-w-0 flex-1" data-v-c68b8436><h4 class="font-bold text-slate-900 dark:text-white text-xs sm:text-sm truncate" data-v-c68b8436>${ssrInterpolate(review.author)}</h4><span class="text-xs text-slate-500 dark:text-slate-400 block" data-v-c68b8436>${ssrInterpolate(formatReviewTime(review.publishTime))}</span></div></div><div class="flex gap-0.5 mb-3 sm:mb-4" data-v-c68b8436><!--[-->`);
          ssrRenderList(5, (i) => {
            _push(`<span class="material-icons text-sm sm:text-base md:text-lg text-yellow-400" data-v-c68b8436>${ssrInterpolate(i <= review.rating ? "star" : "star_border")}</span>`);
          });
          _push(`<!--]--></div><p class="text-slate-600 dark:text-slate-300 italic text-xs sm:text-sm leading-relaxed flex-grow" data-v-c68b8436> &quot;${ssrInterpolate(review.text)}&quot; </p></div>`);
        });
        _push(`<!--]--></div>`);
      } else if (!unref(reviewsLoading) && displayedGoogleReviews.value.length === 0) {
        _push(`<div class="text-center py-8 sm:py-12" data-v-c68b8436><p class="text-xs sm:text-sm text-slate-600 dark:text-slate-400 px-4" data-v-c68b8436>${ssrInterpolate(unref(currentLanguage) === "es" ? "No hay reseñas disponibles en este momento." : "No reviews available at this time.")}</p></div>`);
      } else {
        _push(`<!---->`);
      }
      if (displayedGoogleReviews.value.length > 0) {
        _push(`<div class="mt-6 sm:mt-10 text-center px-4" data-v-c68b8436><a class="inline-flex items-center gap-1 sm:gap-2 text-primary dark:text-brand-yellow font-bold hover:underline text-xs sm:text-sm md:text-base" href="https://www.google.com/maps/place/Quitus+Rent+a+Car" target="_blank" rel="noopener noreferrer" data-v-c68b8436>${ssrInterpolate(unref(t)("home.all_testimonials"))} <span class="material-icons text-xs sm:text-sm" data-v-c68b8436>open_in_new</span></a></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></section><section class="py-16 bg-white dark:bg-background-dark" data-v-c68b8436><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" data-v-c68b8436><div class="grid grid-cols-1 md:grid-cols-3 gap-8 text-center" data-v-c68b8436><div class="p-6" data-v-c68b8436><div class="w-20 h-20 bg-primary/10 dark:bg-slate-800 text-primary dark:text-brand-yellow rounded-full flex items-center justify-center mx-auto mb-6 transition hover:scale-110 duration-300" data-v-c68b8436><span class="material-icons text-4xl" data-v-c68b8436>verified_user</span></div><h3 class="text-xl font-bold text-slate-900 dark:text-white mb-2" data-v-c68b8436>${ssrInterpolate(unref(currentLanguage) === "es" ? "Seguridad Garantizada" : "Guaranteed Safety")}</h3><p class="text-slate-600 dark:text-slate-400 px-4" data-v-c68b8436>${ssrInterpolate(unref(currentLanguage) === "es" ? "Todos nuestros vehículos cuentan con seguro completo y rastreo satelital las 24 horas." : "All our vehicles have complete insurance and 24-hour satellite tracking.")}</p></div><div class="p-6" data-v-c68b8436><div class="w-20 h-20 bg-primary/10 dark:bg-slate-800 text-primary dark:text-brand-yellow rounded-full flex items-center justify-center mx-auto mb-6 transition hover:scale-110 duration-300" data-v-c68b8436><span class="material-icons text-4xl" data-v-c68b8436>support_agent</span></div><h3 class="text-xl font-bold text-slate-900 dark:text-white mb-2" data-v-c68b8436>${ssrInterpolate(unref(currentLanguage) === "es" ? "Soporte 24/7" : "24/7 Support")}</h3><p class="text-slate-600 dark:text-slate-400 px-4" data-v-c68b8436>${ssrInterpolate(unref(currentLanguage) === "es" ? "Estamos contigo en cada kilómetro. Asistencia en carretera inmediata a cualquier hora." : "We are with you every kilometer. Immediate roadside assistance anytime.")}</p></div><div class="p-6" data-v-c68b8436><div class="w-20 h-20 bg-primary/10 dark:bg-slate-800 text-primary dark:text-brand-yellow rounded-full flex items-center justify-center mx-auto mb-6 transition hover:scale-110 duration-300" data-v-c68b8436><span class="material-icons text-4xl" data-v-c68b8436>price_check</span></div><h3 class="text-xl font-bold text-slate-900 dark:text-white mb-2" data-v-c68b8436>${ssrInterpolate(unref(currentLanguage) === "es" ? "Mejores Precios" : "Best Prices")}</h3><p class="text-slate-600 dark:text-slate-400 px-4" data-v-c68b8436>${ssrInterpolate(unref(currentLanguage) === "es" ? "Tarifas transparentes sin cargos ocultos. Garantizamos la mejor relación calidad-precio." : "Transparent rates with no hidden charges. We guarantee the best value for money.")}</p></div></div></div></section></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-c68b8436"]]);
export {
  index as default
};
//# sourceMappingURL=index-ZJQYSH9l.js.map
