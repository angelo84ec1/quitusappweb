import { u as useHead, a as __nuxt_component_0 } from "../server.mjs";
import { defineComponent, ref, computed, mergeProps, unref, withCtx, createTextVNode, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderAttr, ssrRenderComponent, ssrRenderStyle, ssrRenderList, ssrInterpolate } from "vue/server-renderer";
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
  __name: "contactos-whatsapp",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: "Contactos WhatsApp - Quitus Rent a Car"
    });
    const searchQuery = ref("");
    const contacts = ref([]);
    ref(false);
    const filteredContacts = computed(() => {
      if (!searchQuery.value) return contacts.value;
      return contacts.value.filter(
        (c) => c.nombre_completo.toLowerCase().includes(searchQuery.value.toLowerCase()) || c.numero_whatsapp.includes(searchQuery.value)
      );
    });
    const formatDate = (date) => {
      const d = new Date(date);
      const today = /* @__PURE__ */ new Date();
      const yesterday = new Date(today);
      yesterday.setDate(yesterday.getDate() - 1);
      if (d.toDateString() === today.toDateString()) return "Hoy";
      if (d.toDateString() === yesterday.toDateString()) return "Ayer";
      return d.toLocaleDateString("es-ES");
    };
    const formatTime = (date) => {
      const d = new Date(date);
      return d.toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" });
    };
    const getInitials = (name) => {
      return name.split(" ").map((word) => word[0]).join("").toUpperCase().slice(0, 2);
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen bg-background-light dark:bg-background-dark flex flex-col" }, _attrs))}><header class="flex items-center justify-between whitespace-nowrap border-b border-solid border-slate-200 dark:border-slate-700 bg-white dark:bg-surface-dark px-6 py-3 shrink-0 z-20 shadow-sm sticky top-0"><div class="flex items-center gap-6"><div class="flex items-center gap-3 text-secondary dark:text-white"><div class="size-8 text-primary"><svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><path clip-rule="evenodd" d="M39.475 21.6262C40.358 21.4363 40.6863 21.5589 40.7581 21.5934C40.7876 21.655 40.8547 21.857 40.8082 22.3336C40.7408 23.0255 40.4502 24.0046 39.8572 25.2301C38.6799 27.6631 36.5085 30.6631 33.5858 33.5858C30.6631 36.5085 27.6632 38.6799 25.2301 39.8572C24.0046 40.4502 23.0255 40.7407 22.3336 40.8082C21.8571 40.8547 21.6551 40.7875 21.5934 40.7581C21.5589 40.6863 21.4363 40.358 21.6262 39.475C21.8562 38.4054 22.4689 36.9657 23.5038 35.2817C24.7575 33.2417 26.5497 30.9744 28.7621 28.762C30.9744 26.5497 33.2417 24.7574 35.2817 23.5037C36.9657 22.4689 38.4054 21.8562 39.475 21.6262ZM4.41189 29.2403L18.7597 43.5881C19.8813 44.7097 21.4027 44.9179 22.7217 44.7893C24.0585 44.659 25.5148 44.1631 26.9723 43.4579C29.9052 42.0387 33.2618 39.5667 36.4142 36.4142C39.5667 33.2618 42.0387 29.9052 43.4579 26.9723C44.1631 25.5148 44.659 24.0585 44.7893 22.7217C44.9179 21.4027 44.7097 19.8813 43.5881 18.7597L29.2403 4.41187C27.8527 3.02428 25.8765 3.02573 24.2861 3.36776C22.6081 3.72863 20.7334 4.58419 18.8396 5.74801C16.4978 7.18716 13.9881 9.18353 11.5858 11.5858C9.18354 13.988 7.18717 16.4978 5.74802 18.8396C4.58421 20.7334 3.72865 22.6081 3.36778 24.2861C3.02574 25.8765 3.02429 27.8527 4.41189 29.2403Z" fill="currentColor" fill-rule="evenodd"></path></svg></div><h2 class="text-secondary dark:text-white text-xl font-bold leading-tight tracking-[-0.015em]">Quitus Rent a Car</h2></div><label class="hidden md:flex flex-col min-w-40 w-80 h-10"><div class="flex w-full flex-1 items-stretch rounded-lg h-full border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 overflow-hidden group focus-within:ring-2 focus-within:ring-secondary/20"><div class="text-slate-400 flex items-center justify-center pl-3"><span class="material-icons text-[20px]">search</span></div><input${ssrRenderAttr("value", unref(searchQuery))} class="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden text-slate-900 dark:text-white focus:outline-0 focus:ring-0 border-none bg-transparent h-full placeholder:text-slate-400 px-3 text-sm font-normal" placeholder="Buscar en listado..."></div></label></div><div class="flex flex-1 justify-end gap-6 items-center"><nav class="hidden lg:flex items-center gap-6">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/admin",
        class: "text-slate-600 dark:text-slate-300 hover:text-secondary dark:hover:text-primary text-sm font-medium transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Dashboard`);
          } else {
            return [
              createTextVNode("Dashboard")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/admin/reservas",
        class: "text-slate-600 dark:text-slate-300 hover:text-secondary dark:hover:text-primary text-sm font-medium transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Reservas`);
          } else {
            return [
              createTextVNode("Reservas")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<a href="#" class="text-secondary dark:text-primary text-sm font-bold border-b-2 border-primary pb-0.5">Contactos WhatsApp</a><a href="#" class="text-slate-600 dark:text-slate-300 hover:text-secondary dark:hover:text-primary text-sm font-medium transition-colors">Clientes</a></nav><div class="h-6 w-px bg-slate-200 dark:bg-slate-700 mx-2"></div><div class="flex gap-3 items-center"><button class="flex items-center justify-center rounded-lg size-9 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors relative"><span class="material-icons text-[20px]">notifications</span><span class="absolute top-2 right-2 size-2 rounded-full bg-red-500 border border-white dark:border-slate-800"></span></button><div class="flex items-center gap-3 pl-2"><div class="text-right hidden sm:block"><p class="text-sm font-bold text-slate-900 dark:text-white leading-none">Admin User</p><p class="text-xs text-slate-500 dark:text-slate-400 mt-1">Gerente de Estación</p></div><div class="bg-center bg-no-repeat bg-cover rounded-full size-10 border-2 border-slate-100 dark:border-slate-700 shadow-sm" style="${ssrRenderStyle({ "background-image": 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAMJSvs39C741p3Oqnlp0hAkc7sGKkEBwxyy5VTQBbZdMGRc6K_HwzZYYnH8WFmDzG7DQU_LAugQSAEGztnHUXhE5-9L_1ZnzvMiZjw44HpK0AP973STOBKg_GkO--Qd5drA4KB0E1W7cSGZCw1SPSG1aWWBn8KXPVejmRo5fQtn27FjiRZZfwfzLs9b48oeL5Yb13vlKs77aaoKpCFmEhZh6PvBljIAMkgoEO6eHGJDUtiniqx-sSKegISbaa-gwlwvef_Ts0SfyJ4")' })}"></div></div></div></div></header><main class="flex-1 overflow-y-auto bg-slate-50 dark:bg-neutral-900 p-6 md:p-8"><div class="max-w-7xl mx-auto"><div class="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4"><div><h1 class="text-2xl font-bold text-secondary dark:text-white">Bandeja de Entrada</h1><p class="text-sm text-slate-500 dark:text-slate-400 mt-1">Gestión de comunicaciones vía WhatsApp</p></div><button class="bg-secondary hover:bg-secondary-light text-white text-sm font-bold py-2.5 px-5 rounded-lg flex items-center gap-2 transition-colors shadow-lg shadow-secondary/20"><span class="material-icons text-[20px]">add_comment</span> Nuevo Mensaje </button></div><div class="bg-white dark:bg-surface-dark rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden"><div class="overflow-x-auto"><table class="w-full text-left border-collapse"><thead class="bg-slate-50 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700"><tr><th class="py-4 px-6 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 w-48 whitespace-nowrap">Fecha</th><th class="py-4 px-6 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 w-64 md:w-80 whitespace-nowrap">Número WhatsApp</th><th class="py-4 px-6 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Mensaje</th></tr></thead><tbody class="divide-y divide-slate-100 dark:divide-slate-700"><!--[-->`);
      ssrRenderList(unref(filteredContacts), (contact) => {
        _push(`<tr class="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group cursor-pointer"><td class="py-4 px-6 align-top"><div class="text-sm font-semibold text-slate-900 dark:text-white">${ssrInterpolate(formatDate(contact.fecha))}</div><div class="text-xs text-slate-500 dark:text-slate-400">${ssrInterpolate(formatTime(contact.fecha))}</div></td><td class="py-4 px-6 align-top"><div class="flex items-center gap-3"><div class="size-10 rounded-full bg-primary/20 text-secondary flex items-center justify-center text-sm font-bold uppercase shrink-0">${ssrInterpolate(getInitials(contact.nombre_completo))}</div><div><div class="font-bold text-slate-900 dark:text-white text-sm">${ssrInterpolate(contact.nombre_completo)}</div><div class="text-xs text-slate-500 font-mono mt-0.5 flex items-center gap-1"><span class="material-icons text-[14px] text-green-600">chat</span> ${ssrInterpolate(contact.numero_whatsapp)}</div></div></div></td><td class="py-4 px-6 align-top"><p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-2 group-hover:line-clamp-none transition-all"> Mensaje de contacto vía WhatsApp </p><div class="mt-2 flex gap-2"><span class="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"> WHATSAPP </span></div></td></tr>`);
      });
      _push(`<!--]--></tbody></table></div></div></div></main></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/contactos-whatsapp.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=contactos-whatsapp-C3ko8Kok.js.map
