import { b as useLanguage, u as useHead, d as useToast, a as __nuxt_component_0, _ as _export_sfc } from "../server.mjs";
import { defineComponent, ref, mergeProps, unref, withCtx, createTextVNode, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrInterpolate, ssrRenderAttr, ssrRenderComponent, ssrIncludeBooleanAttr } from "vue/server-renderer";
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
  __name: "login",
  __ssrInlineRender: true,
  setup(__props) {
    useLanguage();
    useHead({
      title: "Iniciar Sesión - Quitus Rent a Car",
      meta: [
        {
          name: "description",
          content: "Inicia sesión en tu cuenta de Quitus Rent a Car y accede a nuestros servicios"
        }
      ]
    });
    const loading = ref(false);
    const error = ref("");
    const showPassword = ref(false);
    const formData = ref({
      email: "",
      password: ""
    });
    useToast();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "bg-white font-display text-brand-blue antialiased min-h-screen flex flex-col overflow-hidden" }, _attrs))} data-v-2dbb8ebd><main class="flex flex-1 w-full h-full overflow-hidden" data-v-2dbb8ebd><div class="hidden lg:flex lg:w-1/2 relative bg-brand-blue overflow-hidden" data-v-2dbb8ebd><img alt="A clean modern car driving along a coastal highway with scenic ocean views" class="absolute inset-0 h-full w-full object-cover opacity-90" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDuF2bv5D3DeuSwizKWfr1Wv5vXVJxmZWhw0e8-7h1Ma9rRCT7ebhqY8Up3EHqs7cMV26GPltPFLKEscU4Vy4AY25uepxnp_vqnwkzCUukm1yMs6hphJ9w2pNkO1D5rXhqwZ_m203IKqXKeJfwwKE3CE3t4uqto6xYQTTrh2Z5aXQuRj4FjhF57leUFDj6ERZI5t31giK4NENAln2nx-6qe5mxoH9SdsLDGvJv_t-1gbbqOhXO2AfFnqHr5rntrS4zIieMImVpXvXbb" data-v-2dbb8ebd><div class="absolute inset-0 bg-gradient-to-t from-brand-blue/95 via-brand-blue/20 to-transparent" data-v-2dbb8ebd></div><div class="relative z-10 p-16 mt-auto text-white max-w-xl flex flex-col justify-end h-full pb-24" data-v-2dbb8ebd><div class="inline-flex w-fit items-center gap-2 px-3 py-1 rounded-full bg-brand-yellow/20 backdrop-blur-md border border-brand-yellow/30 text-brand-yellow text-xs font-bold mb-6" data-v-2dbb8ebd><span class="material-icons text-sm" data-v-2dbb8ebd>verified</span><span data-v-2dbb8ebd>Reserva Segura</span></div><h3 class="text-5xl font-extrabold mb-6 leading-tight tracking-tight" data-v-2dbb8ebd>Explora el mundo sin límites</h3><p class="text-xl text-gray-200 font-medium leading-relaxed" data-v-2dbb8ebd>Únete a Quitus y accede a la flota más moderna y segura del mercado con beneficios exclusivos para miembros.</p></div></div><div class="flex flex-1 flex-col justify-center items-center p-8 sm:p-12 lg:p-24 bg-white relative w-full lg:w-1/2 overflow-hidden" data-v-2dbb8ebd><div class="absolute top-0 right-0 -mr-32 -mt-32 w-96 h-96 bg-brand-yellow/10 rounded-full blur-3xl pointer-events-none" data-v-2dbb8ebd></div><div class="w-full max-w-md relative z-10" data-v-2dbb8ebd><div class="mb-10 text-left" data-v-2dbb8ebd><h1 class="text-brand-blue text-4xl font-black leading-tight tracking-tight mb-3" data-v-2dbb8ebd>Bienvenido de nuevo</h1><p class="text-[#6b6b55] text-lg font-medium" data-v-2dbb8ebd>Ingresa tus datos para continuar tu viaje.</p></div>`);
      if (unref(error)) {
        _push(`<div class="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm" data-v-2dbb8ebd>${ssrInterpolate(unref(error))}</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<form class="flex flex-col gap-6" data-v-2dbb8ebd><div class="space-y-2" data-v-2dbb8ebd><label class="text-brand-blue text-sm font-bold leading-normal ml-1" for="email" data-v-2dbb8ebd>Correo electrónico</label><div class="relative group" data-v-2dbb8ebd><div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-brand-blue transition-colors" data-v-2dbb8ebd><span class="material-icons text-[22px]" data-v-2dbb8ebd>mail</span></div><input${ssrRenderAttr("value", unref(formData).email)} class="form-input block w-full rounded-xl border border-[#e7e7da] bg-background-light py-4 pl-12 pr-4 text-brand-blue placeholder-[#8d8d5e] focus:border-brand-yellow focus:ring-4 focus:ring-brand-yellow/20 transition-all font-medium text-base" id="email" placeholder="hola@quitus.com" type="email" required data-v-2dbb8ebd></div></div><div class="space-y-2" data-v-2dbb8ebd><label class="text-brand-blue text-sm font-bold leading-normal ml-1" for="password" data-v-2dbb8ebd>Contraseña</label><div class="relative group" data-v-2dbb8ebd><div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-brand-blue transition-colors" data-v-2dbb8ebd><span class="material-icons text-[22px]" data-v-2dbb8ebd>lock</span></div><input${ssrRenderAttr("value", unref(formData).password)} class="form-input block w-full rounded-xl border border-[#e7e7da] bg-background-light py-4 pl-12 pr-12 text-brand-blue placeholder-[#8d8d5e] focus:border-brand-yellow focus:ring-4 focus:ring-brand-yellow/20 transition-all font-medium text-base" id="password" placeholder="••••••••" type="password" required data-v-2dbb8ebd><button class="absolute inset-y-0 right-0 pr-4 flex items-center text-[#8d8d5e] hover:text-brand-blue transition-colors focus:outline-none" type="button" data-v-2dbb8ebd><span class="material-icons text-[22px]" data-v-2dbb8ebd>${ssrInterpolate(unref(showPassword) ? "visibility" : "visibility_off")}</span></button></div></div><div class="flex justify-end" data-v-2dbb8ebd>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "#",
        class: "text-sm font-bold text-brand-blue/80 hover:text-brand-blue hover:underline decoration-brand-yellow decoration-2 underline-offset-4 transition-all"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` ¿Olvidaste tu contraseña? `);
          } else {
            return [
              createTextVNode(" ¿Olvidaste tu contraseña? ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><button${ssrIncludeBooleanAttr(unref(loading)) ? " disabled" : ""} class="group relative flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl h-14 bg-brand-yellow text-brand-blue text-lg font-bold leading-normal tracking-[0.015em] transition-all hover:shadow-lg hover:shadow-brand-yellow/30 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed mt-2" type="submit" data-v-2dbb8ebd><span class="relative z-10 flex items-center gap-2" data-v-2dbb8ebd>${ssrInterpolate(unref(loading) ? "Iniciando sesión..." : "Iniciar Sesión")} <span class="material-icons text-xl transition-transform group-hover:translate-x-1" data-v-2dbb8ebd>arrow_forward</span></span><div class="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" data-v-2dbb8ebd></div></button></form><div class="mt-8 text-center" data-v-2dbb8ebd><p class="text-[#6b6b55] text-sm font-medium" data-v-2dbb8ebd> ¿Primera vez en Quitus? `);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/registro",
        class: "text-brand-blue font-bold hover:text-brand-yellow transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Crea una cuenta gratis`);
          } else {
            return [
              createTextVNode("Crea una cuenta gratis")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</p></div><div class="mt-8 pt-6 border-t border-[#e7e7da]/50 text-center" data-v-2dbb8ebd><a class="inline-flex items-center gap-2 text-xs font-semibold text-[#8d8d5e] hover:text-brand-blue transition-colors" href="#soporte" data-v-2dbb8ebd><span class="material-icons text-sm" data-v-2dbb8ebd>support_agent</span> ¿Necesitas ayuda? Contacta soporte </a></div></div></div></main></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/login.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const login = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-2dbb8ebd"]]);
export {
  login as default
};
//# sourceMappingURL=login-B7bD9ZTr.js.map
