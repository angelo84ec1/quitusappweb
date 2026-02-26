import { shallowReactive, reactive, effectScope, getCurrentScope, hasInjectionContext, getCurrentInstance, inject, toRef, shallowRef, isReadonly, isRef, isShallow, isReactive, toRaw, defineComponent, h, resolveComponent, computed, ref, mergeProps, withCtx, createVNode, unref, createTextVNode, toDisplayString, useSSRContext, provide, Suspense, Fragment, defineAsyncComponent, onErrorCaptured, onServerPrefetch, resolveDynamicComponent, createApp } from "vue";
import { $fetch } from "/root/quitus/frontbackquitus/frontend/node_modules/ofetch/dist/node.mjs";
import { baseURL } from "#internal/nuxt/paths";
import { createHooks } from "/root/quitus/frontbackquitus/frontend/node_modules/hookable/dist/index.mjs";
import { getContext, executeAsync } from "/root/quitus/frontbackquitus/frontend/node_modules/unctx/dist/index.mjs";
import { sanitizeStatusCode, createError as createError$1 } from "/root/quitus/frontbackquitus/frontend/node_modules/h3/dist/index.mjs";
import { START_LOCATION, createMemoryHistory, createRouter, RouterView } from "vue-router";
import { defu } from "/root/quitus/frontbackquitus/frontend/node_modules/defu/dist/defu.mjs";
import { hasProtocol, joinURL, withQuery, isScriptProtocol, parseQuery, withTrailingSlash, withoutTrailingSlash } from "/root/quitus/frontbackquitus/frontend/node_modules/ufo/dist/index.mjs";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr, ssrInterpolate, ssrRenderClass, ssrRenderTeleport, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual, ssrRenderList, ssrRenderSuspense, ssrRenderVNode } from "vue/server-renderer";
import { useHead as useHead$1, headSymbol } from "/root/quitus/frontbackquitus/frontend/node_modules/@unhead/vue/dist/index.mjs";
if (!globalThis.$fetch) {
  globalThis.$fetch = $fetch.create({
    baseURL: baseURL()
  });
}
if (!("global" in globalThis)) {
  globalThis.global = globalThis;
}
const nuxtLinkDefaults = { "componentName": "NuxtLink" };
const appId = "nuxt-app";
function getNuxtAppCtx(id = appId) {
  return getContext(id, {
    asyncContext: false
  });
}
const NuxtPluginIndicator = "__nuxt_plugin";
function createNuxtApp(options) {
  let hydratingCount = 0;
  const nuxtApp = {
    _id: options.id || appId || "nuxt-app",
    _scope: effectScope(),
    provide: void 0,
    globalName: "nuxt",
    versions: {
      get nuxt() {
        return "3.21.0";
      },
      get vue() {
        return nuxtApp.vueApp.version;
      }
    },
    payload: shallowReactive({
      ...options.ssrContext?.payload || {},
      data: shallowReactive({}),
      state: reactive({}),
      once: /* @__PURE__ */ new Set(),
      _errors: shallowReactive({})
    }),
    static: {
      data: {}
    },
    runWithContext(fn) {
      if (nuxtApp._scope.active && !getCurrentScope()) {
        return nuxtApp._scope.run(() => callWithNuxt(nuxtApp, fn));
      }
      return callWithNuxt(nuxtApp, fn);
    },
    isHydrating: false,
    deferHydration() {
      if (!nuxtApp.isHydrating) {
        return () => {
        };
      }
      hydratingCount++;
      let called = false;
      return () => {
        if (called) {
          return;
        }
        called = true;
        hydratingCount--;
        if (hydratingCount === 0) {
          nuxtApp.isHydrating = false;
          return nuxtApp.callHook("app:suspense:resolve");
        }
      };
    },
    _asyncDataPromises: {},
    _asyncData: shallowReactive({}),
    _payloadRevivers: {},
    ...options
  };
  {
    nuxtApp.payload.serverRendered = true;
  }
  if (nuxtApp.ssrContext) {
    nuxtApp.payload.path = nuxtApp.ssrContext.url;
    nuxtApp.ssrContext.nuxt = nuxtApp;
    nuxtApp.ssrContext.payload = nuxtApp.payload;
    nuxtApp.ssrContext.config = {
      public: nuxtApp.ssrContext.runtimeConfig.public,
      app: nuxtApp.ssrContext.runtimeConfig.app
    };
  }
  nuxtApp.hooks = createHooks();
  nuxtApp.hook = nuxtApp.hooks.hook;
  {
    const contextCaller = async function(hooks, args) {
      for (const hook of hooks) {
        await nuxtApp.runWithContext(() => hook(...args));
      }
    };
    nuxtApp.hooks.callHook = (name, ...args) => nuxtApp.hooks.callHookWith(contextCaller, name, ...args);
  }
  nuxtApp.callHook = nuxtApp.hooks.callHook;
  nuxtApp.provide = (name, value) => {
    const $name = "$" + name;
    defineGetter(nuxtApp, $name, value);
    defineGetter(nuxtApp.vueApp.config.globalProperties, $name, value);
  };
  defineGetter(nuxtApp.vueApp, "$nuxt", nuxtApp);
  defineGetter(nuxtApp.vueApp.config.globalProperties, "$nuxt", nuxtApp);
  const runtimeConfig = options.ssrContext.runtimeConfig;
  nuxtApp.provide("config", runtimeConfig);
  return nuxtApp;
}
function registerPluginHooks(nuxtApp, plugin2) {
  if (plugin2.hooks) {
    nuxtApp.hooks.addHooks(plugin2.hooks);
  }
}
async function applyPlugin(nuxtApp, plugin2) {
  if (typeof plugin2 === "function") {
    const { provide: provide2 } = await nuxtApp.runWithContext(() => plugin2(nuxtApp)) || {};
    if (provide2 && typeof provide2 === "object") {
      for (const key in provide2) {
        nuxtApp.provide(key, provide2[key]);
      }
    }
  }
}
async function applyPlugins(nuxtApp, plugins2) {
  const resolvedPlugins = /* @__PURE__ */ new Set();
  const unresolvedPlugins = [];
  const parallels = [];
  let error = void 0;
  let promiseDepth = 0;
  async function executePlugin(plugin2) {
    const unresolvedPluginsForThisPlugin = plugin2.dependsOn?.filter((name) => plugins2.some((p) => p._name === name) && !resolvedPlugins.has(name)) ?? [];
    if (unresolvedPluginsForThisPlugin.length > 0) {
      unresolvedPlugins.push([new Set(unresolvedPluginsForThisPlugin), plugin2]);
    } else {
      const promise = applyPlugin(nuxtApp, plugin2).then(async () => {
        if (plugin2._name) {
          resolvedPlugins.add(plugin2._name);
          await Promise.all(unresolvedPlugins.map(async ([dependsOn, unexecutedPlugin]) => {
            if (dependsOn.has(plugin2._name)) {
              dependsOn.delete(plugin2._name);
              if (dependsOn.size === 0) {
                promiseDepth++;
                await executePlugin(unexecutedPlugin);
              }
            }
          }));
        }
      }).catch((e) => {
        if (!plugin2.parallel && !nuxtApp.payload.error) {
          throw e;
        }
        error ||= e;
      });
      if (plugin2.parallel) {
        parallels.push(promise);
      } else {
        await promise;
      }
    }
  }
  for (const plugin2 of plugins2) {
    if (nuxtApp.ssrContext?.islandContext && plugin2.env?.islands === false) {
      continue;
    }
    registerPluginHooks(nuxtApp, plugin2);
  }
  for (const plugin2 of plugins2) {
    if (nuxtApp.ssrContext?.islandContext && plugin2.env?.islands === false) {
      continue;
    }
    await executePlugin(plugin2);
  }
  await Promise.all(parallels);
  if (promiseDepth) {
    for (let i = 0; i < promiseDepth; i++) {
      await Promise.all(parallels);
    }
  }
  if (error) {
    throw nuxtApp.payload.error || error;
  }
}
// @__NO_SIDE_EFFECTS__
function defineNuxtPlugin(plugin2) {
  if (typeof plugin2 === "function") {
    return plugin2;
  }
  const _name = plugin2._name || plugin2.name;
  delete plugin2.name;
  return Object.assign(plugin2.setup || (() => {
  }), plugin2, { [NuxtPluginIndicator]: true, _name });
}
function callWithNuxt(nuxt, setup, args) {
  const fn = () => setup();
  const nuxtAppCtx = getNuxtAppCtx(nuxt._id);
  {
    return nuxt.vueApp.runWithContext(() => nuxtAppCtx.callAsync(nuxt, fn));
  }
}
function tryUseNuxtApp(id) {
  let nuxtAppInstance;
  if (hasInjectionContext()) {
    nuxtAppInstance = getCurrentInstance()?.appContext.app.$nuxt;
  }
  nuxtAppInstance ||= getNuxtAppCtx(id).tryUse();
  return nuxtAppInstance || null;
}
function useNuxtApp(id) {
  const nuxtAppInstance = tryUseNuxtApp(id);
  if (!nuxtAppInstance) {
    {
      throw new Error("[nuxt] instance unavailable");
    }
  }
  return nuxtAppInstance;
}
// @__NO_SIDE_EFFECTS__
function useRuntimeConfig(_event) {
  return useNuxtApp().$config;
}
function defineGetter(obj, key, val) {
  Object.defineProperty(obj, key, { get: () => val });
}
const LayoutMetaSymbol = /* @__PURE__ */ Symbol("layout-meta");
const PageRouteSymbol = /* @__PURE__ */ Symbol("route");
import.meta.url.replace(/\/app\/.*$/, "/");
const useRouter = () => {
  return useNuxtApp()?.$router;
};
const useRoute = () => {
  if (hasInjectionContext()) {
    return inject(PageRouteSymbol, useNuxtApp()._route);
  }
  return useNuxtApp()._route;
};
// @__NO_SIDE_EFFECTS__
function defineNuxtRouteMiddleware(middleware) {
  return middleware;
}
const isProcessingMiddleware = () => {
  try {
    if (useNuxtApp()._processingMiddleware) {
      return true;
    }
  } catch {
    return false;
  }
  return false;
};
const URL_QUOTE_RE = /"/g;
const navigateTo = (to, options) => {
  to ||= "/";
  const toPath = typeof to === "string" ? to : "path" in to ? resolveRouteObject(to) : useRouter().resolve(to).href;
  const isExternalHost = hasProtocol(toPath, { acceptRelative: true });
  const isExternal = options?.external || isExternalHost;
  if (isExternal) {
    if (!options?.external) {
      throw new Error("Navigating to an external URL is not allowed by default. Use `navigateTo(url, { external: true })`.");
    }
    const { protocol } = new URL(toPath, "http://localhost");
    if (protocol && isScriptProtocol(protocol)) {
      throw new Error(`Cannot navigate to a URL with '${protocol}' protocol.`);
    }
  }
  const inMiddleware = isProcessingMiddleware();
  const router = useRouter();
  const nuxtApp = useNuxtApp();
  {
    if (nuxtApp.ssrContext) {
      const fullPath = typeof to === "string" || isExternal ? toPath : router.resolve(to).fullPath || "/";
      const location2 = isExternal ? toPath : joinURL((/* @__PURE__ */ useRuntimeConfig()).app.baseURL, fullPath);
      const redirect = async function(response) {
        await nuxtApp.callHook("app:redirected");
        const encodedLoc = location2.replace(URL_QUOTE_RE, "%22");
        const encodedHeader = encodeURL(location2, isExternalHost);
        nuxtApp.ssrContext["~renderResponse"] = {
          statusCode: sanitizeStatusCode(options?.redirectCode || 302, 302),
          body: `<!DOCTYPE html><html><head><meta http-equiv="refresh" content="0; url=${encodedLoc}"></head></html>`,
          headers: { location: encodedHeader }
        };
        return response;
      };
      if (!isExternal && inMiddleware) {
        router.afterEach((final) => final.fullPath === fullPath ? redirect(false) : void 0);
        return to;
      }
      return redirect(!inMiddleware ? void 0 : (
        /* abort route navigation */
        false
      ));
    }
  }
  if (isExternal) {
    nuxtApp._scope.stop();
    if (options?.replace) {
      (void 0).replace(toPath);
    } else {
      (void 0).href = toPath;
    }
    if (inMiddleware) {
      if (!nuxtApp.isHydrating) {
        return false;
      }
      return new Promise(() => {
      });
    }
    return Promise.resolve();
  }
  return options?.replace ? router.replace(to) : router.push(to);
};
function resolveRouteObject(to) {
  return withQuery(to.path || "", to.query || {}) + (to.hash || "");
}
function encodeURL(location2, isExternalHost = false) {
  const url = new URL(location2, "http://localhost");
  if (!isExternalHost) {
    return url.pathname + url.search + url.hash;
  }
  if (location2.startsWith("//")) {
    return url.toString().replace(url.protocol, "");
  }
  return url.toString();
}
const NUXT_ERROR_SIGNATURE = "__nuxt_error";
const useError = /* @__NO_SIDE_EFFECTS__ */ () => toRef(useNuxtApp().payload, "error");
const showError = (error) => {
  const nuxtError = createError(error);
  try {
    const error2 = /* @__PURE__ */ useError();
    if (false) ;
    error2.value ||= nuxtError;
  } catch {
    throw nuxtError;
  }
  return nuxtError;
};
const isNuxtError = (error) => !!error && typeof error === "object" && NUXT_ERROR_SIGNATURE in error;
const createError = (error) => {
  if (typeof error !== "string" && error.statusText) {
    error.message ??= error.statusText;
  }
  const nuxtError = createError$1(error);
  Object.defineProperty(nuxtError, NUXT_ERROR_SIGNATURE, {
    value: true,
    configurable: false,
    writable: false
  });
  return nuxtError;
};
const unhead_k2P3m_ZDyjlr2mMYnoDPwavjsDN8hBlk9cFai0bbopU = /* @__PURE__ */ defineNuxtPlugin({
  name: "nuxt:head",
  enforce: "pre",
  setup(nuxtApp) {
    const head = nuxtApp.ssrContext.head;
    nuxtApp.vueApp.use(head);
  }
});
function toArray(value) {
  return Array.isArray(value) ? value : [value];
}
const matcher = (m, p) => {
  return [];
};
const _routeRulesMatcher = (path) => defu({}, ...matcher().map((r) => r.data).reverse());
const routeRulesMatcher = _routeRulesMatcher;
function getRouteRules(arg) {
  const path = typeof arg === "string" ? arg : arg.path;
  try {
    return routeRulesMatcher(path);
  } catch (e) {
    console.error("[nuxt] Error matching route rules.", e);
    return {};
  }
}
const __nuxt_page_meta$k = {
  layout: "default"
};
const __nuxt_page_meta$j = {
  layout: "default"
};
const __nuxt_page_meta$i = {
  layout: "default"
};
const __nuxt_page_meta$h = {
  layout: "none"
};
const __nuxt_page_meta$g = {
  layout: "default"
};
const __nuxt_page_meta$f = {
  layout: "default"
};
const __nuxt_page_meta$e = {
  layout: "default"
};
const __nuxt_page_meta$d = {
  layout: "default"
};
const __nuxt_page_meta$c = {
  layout: "default"
};
const __nuxt_page_meta$b = {
  layout: "default"
};
const __nuxt_page_meta$a = {
  layout: "default"
};
const __nuxt_page_meta$9 = {
  layout: "default"
};
const __nuxt_page_meta$8 = {
  layout: "default"
};
const __nuxt_page_meta$7 = {
  layout: "default"
};
const __nuxt_page_meta$6 = {
  layout: "default"
};
const __nuxt_page_meta$5 = {
  layout: "default"
};
const __nuxt_page_meta$4 = {
  layout: "default"
};
const __nuxt_page_meta$3 = {
  layout: "default"
};
const __nuxt_page_meta$2 = {
  layout: "default"
};
const __nuxt_page_meta$1 = {
  layout: "default"
};
const __nuxt_page_meta = {
  layout: "default"
};
const _routes = [
  {
    name: "blog",
    path: "/blog",
    meta: __nuxt_page_meta$k || {},
    component: () => import("./_nuxt/blog-BeulRr0w.js")
  },
  {
    name: "pago",
    path: "/pago",
    meta: __nuxt_page_meta$j || {},
    component: () => import("./_nuxt/pago-Ca6l26iK.js")
  },
  {
    name: "index",
    path: "/",
    meta: __nuxt_page_meta$i || {},
    component: () => import("./_nuxt/index-ZJQYSH9l.js")
  },
  {
    name: "login",
    path: "/login",
    meta: __nuxt_page_meta$h || {},
    component: () => import("./_nuxt/login-B7bD9ZTr.js")
  },
  {
    name: "ofertas",
    path: "/ofertas",
    meta: __nuxt_page_meta$g || {},
    component: () => import("./_nuxt/ofertas-SJqGAohu.js")
  },
  {
    name: "contacto",
    path: "/contacto",
    meta: __nuxt_page_meta$f || {},
    component: () => import("./_nuxt/contacto-dorYUTpa.js")
  },
  {
    name: "nosotros",
    path: "/nosotros",
    meta: __nuxt_page_meta$e || {},
    component: () => import("./_nuxt/nosotros-D_lwT1Uk.js")
  },
  {
    name: "registro",
    path: "/registro",
    meta: __nuxt_page_meta$d || {},
    component: () => import("./_nuxt/registro-BtmISrS7.js")
  },
  {
    name: "reservas",
    path: "/reservas",
    meta: __nuxt_page_meta$c || {},
    component: () => import("./_nuxt/reservas-C6FdajT9.js")
  },
  {
    name: "vehiculos",
    path: "/vehiculos",
    meta: __nuxt_page_meta$b || {},
    component: () => import("./_nuxt/vehiculos-BbeJT5Y3.js")
  },
  {
    name: "admin",
    path: "/admin",
    meta: { ...__nuxt_page_meta$a || {}, ...{ "middleware": "auth" } },
    component: () => import("./_nuxt/index-DMoHPuZ4.js")
  },
  {
    name: "admin-pagos",
    path: "/admin/pagos",
    meta: { ...__nuxt_page_meta$9 || {}, ...{ "middleware": "auth" } },
    component: () => import("./_nuxt/pagos-DtZqH0nc.js")
  },
  {
    name: "admin-reportes",
    path: "/admin/reportes",
    meta: { ...__nuxt_page_meta$8 || {}, ...{ "middleware": "auth" } },
    component: () => import("./_nuxt/reportes-2NYMyv1m.js")
  },
  {
    name: "admin-reservas",
    path: "/admin/reservas",
    meta: { ...__nuxt_page_meta$7 || {}, ...{ "middleware": "auth" } },
    component: () => import("./_nuxt/reservas-BhjXFFkl.js")
  },
  {
    name: "admin-usuarios",
    path: "/admin/usuarios",
    meta: { ...__nuxt_page_meta$6 || {}, ...{ "middleware": "auth" } },
    component: () => import("./_nuxt/usuarios-CKfXf9HH.js")
  },
  {
    name: "admin-contactos",
    path: "/admin/contactos",
    meta: __nuxt_page_meta$5 || {},
    component: () => import("./_nuxt/contactos-D_C3M6AG.js")
  },
  {
    name: "admin-vehiculos",
    path: "/admin/vehiculos",
    meta: { ...__nuxt_page_meta$4 || {}, ...{ "middleware": "auth" } },
    component: () => import("./_nuxt/vehiculos-B2GjoXiG.js")
  },
  {
    name: "dashboard",
    path: "/dashboard",
    meta: { ...__nuxt_page_meta$3 || {}, ...{ "middleware": "auth" } },
    component: () => import("./_nuxt/index-cqlhNGTq.js")
  },
  {
    name: "dashboard-perfil",
    path: "/dashboard/perfil",
    meta: { ...__nuxt_page_meta$2 || {}, ...{ "middleware": "auth" } },
    component: () => import("./_nuxt/perfil-rXArJjD2.js")
  },
  {
    name: "dashboard-reservas",
    path: "/dashboard/reservas",
    meta: { ...__nuxt_page_meta$1 || {}, ...{ "middleware": "auth" } },
    component: () => import("./_nuxt/reservas-BIDEET9J.js")
  },
  {
    name: "admin-contactos-whatsapp",
    path: "/admin/contactos-whatsapp",
    meta: __nuxt_page_meta || {},
    component: () => import("./_nuxt/contactos-whatsapp-C3ko8Kok.js")
  }
];
const ROUTE_KEY_PARENTHESES_RE = /(:\w+)\([^)]+\)/g;
const ROUTE_KEY_SYMBOLS_RE = /(:\w+)[?+*]/g;
const ROUTE_KEY_NORMAL_RE = /:\w+/g;
function generateRouteKey(route) {
  const source = route?.meta.key ?? route.path.replace(ROUTE_KEY_PARENTHESES_RE, "$1").replace(ROUTE_KEY_SYMBOLS_RE, "$1").replace(ROUTE_KEY_NORMAL_RE, (r) => route.params[r.slice(1)]?.toString() || "");
  return typeof source === "function" ? source(route) : source;
}
function isChangingPage(to, from) {
  if (to === from || from === START_LOCATION) {
    return false;
  }
  if (generateRouteKey(to) !== generateRouteKey(from)) {
    return true;
  }
  const areComponentsSame = to.matched.every(
    (comp, index) => comp.components && comp.components.default === from.matched[index]?.components?.default
  );
  if (areComponentsSame) {
    return false;
  }
  return true;
}
const routerOptions0 = {
  scrollBehavior(to, from, savedPosition) {
    const nuxtApp = useNuxtApp();
    const hashScrollBehaviour = useRouter().options?.scrollBehaviorType ?? "auto";
    if (to.path.replace(/\/$/, "") === from.path.replace(/\/$/, "")) {
      if (from.hash && !to.hash) {
        return { left: 0, top: 0 };
      }
      if (to.hash) {
        return { el: to.hash, top: _getHashElementScrollMarginTop(to.hash), behavior: hashScrollBehaviour };
      }
      return false;
    }
    const routeAllowsScrollToTop = typeof to.meta.scrollToTop === "function" ? to.meta.scrollToTop(to, from) : to.meta.scrollToTop;
    if (routeAllowsScrollToTop === false) {
      return false;
    }
    const hookToWait = nuxtApp._runningTransition ? "page:transition:finish" : "page:loading:end";
    return new Promise((resolve) => {
      if (from === START_LOCATION) {
        resolve(_calculatePosition(to, from, savedPosition, hashScrollBehaviour));
        return;
      }
      nuxtApp.hooks.hookOnce(hookToWait, () => {
        requestAnimationFrame(() => resolve(_calculatePosition(to, from, savedPosition, hashScrollBehaviour)));
      });
    });
  }
};
function _getHashElementScrollMarginTop(selector) {
  try {
    const elem = (void 0).querySelector(selector);
    if (elem) {
      return (Number.parseFloat(getComputedStyle(elem).scrollMarginTop) || 0) + (Number.parseFloat(getComputedStyle((void 0).documentElement).scrollPaddingTop) || 0);
    }
  } catch {
  }
  return 0;
}
function _calculatePosition(to, from, savedPosition, defaultHashScrollBehaviour) {
  if (savedPosition) {
    return savedPosition;
  }
  const isPageNavigation = isChangingPage(to, from);
  if (to.hash) {
    return {
      el: to.hash,
      top: _getHashElementScrollMarginTop(to.hash),
      behavior: isPageNavigation ? defaultHashScrollBehaviour : "instant"
    };
  }
  return {
    left: 0,
    top: 0
  };
}
const configRouterOptions = {
  hashMode: false,
  scrollBehaviorType: "auto"
};
const routerOptions = {
  ...configRouterOptions,
  ...routerOptions0
};
const validate = /* @__PURE__ */ defineNuxtRouteMiddleware(async (to, from) => {
  let __temp, __restore;
  if (!to.meta?.validate) {
    return;
  }
  const result = ([__temp, __restore] = executeAsync(() => Promise.resolve(to.meta.validate(to))), __temp = await __temp, __restore(), __temp);
  if (result === true) {
    return;
  }
  const error = createError({
    fatal: false,
    // eslint-disable-next-line @typescript-eslint/no-deprecated
    status: result && (result.status || result.statusCode) || 404,
    // eslint-disable-next-line @typescript-eslint/no-deprecated
    statusText: result && (result.statusText || result.statusMessage) || `Page Not Found: ${to.fullPath}`,
    data: {
      path: to.fullPath
    }
  });
  return error;
});
const manifest_45route_45rule = /* @__PURE__ */ defineNuxtRouteMiddleware((to) => {
  {
    return;
  }
});
const globalMiddleware = [
  validate,
  manifest_45route_45rule
];
const namedMiddleware = {
  auth: () => import("./_nuxt/auth-xUWGLp5Z.js")
};
const plugin = /* @__PURE__ */ defineNuxtPlugin({
  name: "nuxt:router",
  enforce: "pre",
  async setup(nuxtApp) {
    let __temp, __restore;
    let routerBase = (/* @__PURE__ */ useRuntimeConfig()).app.baseURL;
    const history = routerOptions.history?.(routerBase) ?? createMemoryHistory(routerBase);
    const routes = routerOptions.routes ? ([__temp, __restore] = executeAsync(() => routerOptions.routes(_routes)), __temp = await __temp, __restore(), __temp) ?? _routes : _routes;
    let startPosition;
    const router = createRouter({
      ...routerOptions,
      scrollBehavior: (to, from, savedPosition) => {
        if (from === START_LOCATION) {
          startPosition = savedPosition;
          return;
        }
        if (routerOptions.scrollBehavior) {
          router.options.scrollBehavior = routerOptions.scrollBehavior;
          if ("scrollRestoration" in (void 0).history) {
            const unsub = router.beforeEach(() => {
              unsub();
              (void 0).history.scrollRestoration = "manual";
            });
          }
          return routerOptions.scrollBehavior(to, START_LOCATION, startPosition || savedPosition);
        }
      },
      history,
      routes
    });
    nuxtApp.vueApp.use(router);
    const previousRoute = shallowRef(router.currentRoute.value);
    router.afterEach((_to, from) => {
      previousRoute.value = from;
    });
    Object.defineProperty(nuxtApp.vueApp.config.globalProperties, "previousRoute", {
      get: () => previousRoute.value
    });
    const initialURL = nuxtApp.ssrContext.url;
    const _route = shallowRef(router.currentRoute.value);
    const syncCurrentRoute = () => {
      _route.value = router.currentRoute.value;
    };
    router.afterEach((to, from) => {
      if (to.matched.at(-1)?.components?.default === from.matched.at(-1)?.components?.default) {
        syncCurrentRoute();
      }
    });
    const route = { sync: syncCurrentRoute };
    for (const key in _route.value) {
      Object.defineProperty(route, key, {
        get: () => _route.value[key],
        enumerable: true
      });
    }
    nuxtApp._route = shallowReactive(route);
    nuxtApp._middleware ||= {
      global: [],
      named: {}
    };
    if (!nuxtApp.ssrContext?.islandContext) {
      router.afterEach(async (to, _from, failure) => {
        delete nuxtApp._processingMiddleware;
        if (failure) {
          await nuxtApp.callHook("page:loading:end");
        }
        if (failure?.type === 4) {
          return;
        }
        if (to.redirectedFrom && to.fullPath !== initialURL) {
          await nuxtApp.runWithContext(() => navigateTo(to.fullPath || "/"));
        }
      });
    }
    try {
      if (true) {
        ;
        [__temp, __restore] = executeAsync(() => router.push(initialURL)), await __temp, __restore();
        ;
      }
      ;
      [__temp, __restore] = executeAsync(() => router.isReady()), await __temp, __restore();
      ;
    } catch (error2) {
      [__temp, __restore] = executeAsync(() => nuxtApp.runWithContext(() => showError(error2))), await __temp, __restore();
    }
    const resolvedInitialRoute = router.currentRoute.value;
    syncCurrentRoute();
    if (nuxtApp.ssrContext?.islandContext) {
      return { provide: { router } };
    }
    const initialLayout = nuxtApp.payload.state._layout;
    router.beforeEach(async (to, from) => {
      await nuxtApp.callHook("page:loading:start");
      to.meta = reactive(to.meta);
      if (nuxtApp.isHydrating && initialLayout && !isReadonly(to.meta.layout)) {
        to.meta.layout = initialLayout;
      }
      nuxtApp._processingMiddleware = true;
      if (!nuxtApp.ssrContext?.islandContext) {
        const middlewareEntries = /* @__PURE__ */ new Set([...globalMiddleware, ...nuxtApp._middleware.global]);
        for (const component of to.matched) {
          const componentMiddleware = component.meta.middleware;
          if (!componentMiddleware) {
            continue;
          }
          for (const entry2 of toArray(componentMiddleware)) {
            middlewareEntries.add(entry2);
          }
        }
        const routeRules = getRouteRules({ path: to.path });
        if (routeRules.appMiddleware) {
          for (const key in routeRules.appMiddleware) {
            if (routeRules.appMiddleware[key]) {
              middlewareEntries.add(key);
            } else {
              middlewareEntries.delete(key);
            }
          }
        }
        for (const entry2 of middlewareEntries) {
          const middleware = typeof entry2 === "string" ? nuxtApp._middleware.named[entry2] || await namedMiddleware[entry2]?.().then((r) => r.default || r) : entry2;
          if (!middleware) {
            throw new Error(`Unknown route middleware: '${entry2}'.`);
          }
          try {
            if (false) ;
            const result = await nuxtApp.runWithContext(() => middleware(to, from));
            if (true) {
              if (result === false || result instanceof Error) {
                const error2 = result || createError({
                  status: 404,
                  statusText: `Page Not Found: ${initialURL}`
                });
                await nuxtApp.runWithContext(() => showError(error2));
                return false;
              }
            }
            if (result === true) {
              continue;
            }
            if (result === false) {
              return result;
            }
            if (result) {
              if (isNuxtError(result) && result.fatal) {
                await nuxtApp.runWithContext(() => showError(result));
              }
              return result;
            }
          } catch (err) {
            const error2 = createError(err);
            if (error2.fatal) {
              await nuxtApp.runWithContext(() => showError(error2));
            }
            return error2;
          }
        }
      }
    });
    router.onError(async () => {
      delete nuxtApp._processingMiddleware;
      await nuxtApp.callHook("page:loading:end");
    });
    router.afterEach((to) => {
      if (to.matched.length === 0) {
        return nuxtApp.runWithContext(() => showError(createError({
          status: 404,
          fatal: false,
          statusText: `Page not found: ${to.fullPath}`,
          data: {
            path: to.fullPath
          }
        })));
      }
    });
    nuxtApp.hooks.hookOnce("app:created", async () => {
      try {
        if ("name" in resolvedInitialRoute) {
          resolvedInitialRoute.name = void 0;
        }
        await router.replace({
          ...resolvedInitialRoute,
          force: true
        });
        router.options.scrollBehavior = routerOptions.scrollBehavior;
      } catch (error2) {
        await nuxtApp.runWithContext(() => showError(error2));
      }
    });
    return { provide: { router } };
  }
});
function injectHead(nuxtApp) {
  const nuxt = nuxtApp || tryUseNuxtApp();
  return nuxt?.ssrContext?.head || nuxt?.runWithContext(() => {
    if (hasInjectionContext()) {
      return inject(headSymbol);
    }
  });
}
function useHead(input, options = {}) {
  const head = injectHead(options.nuxt);
  if (head) {
    return useHead$1(input, { head, ...options });
  }
}
function definePayloadReducer(name, reduce) {
  {
    useNuxtApp().ssrContext["~payloadReducers"][name] = reduce;
  }
}
const reducers = [
  ["NuxtError", (data) => isNuxtError(data) && data.toJSON()],
  ["EmptyShallowRef", (data) => isRef(data) && isShallow(data) && !data.value && (typeof data.value === "bigint" ? "0n" : JSON.stringify(data.value) || "_")],
  ["EmptyRef", (data) => isRef(data) && !data.value && (typeof data.value === "bigint" ? "0n" : JSON.stringify(data.value) || "_")],
  ["ShallowRef", (data) => isRef(data) && isShallow(data) && data.value],
  ["ShallowReactive", (data) => isReactive(data) && isShallow(data) && toRaw(data)],
  ["Ref", (data) => isRef(data) && data.value],
  ["Reactive", (data) => isReactive(data) && toRaw(data)]
];
const revive_payload_server_MVtmlZaQpj6ApFmshWfUWl5PehCebzaBf2NuRMiIbms = /* @__PURE__ */ defineNuxtPlugin({
  name: "nuxt:revive-payload:server",
  setup() {
    for (const [reducer, fn] of reducers) {
      definePayloadReducer(reducer, fn);
    }
  }
});
const components_plugin_z4hgvsiddfKkfXTP6M8M4zG5Cb7sGnDhcryKVM45Di4 = /* @__PURE__ */ defineNuxtPlugin({
  name: "nuxt:global-components"
});
const plugins = [
  unhead_k2P3m_ZDyjlr2mMYnoDPwavjsDN8hBlk9cFai0bbopU,
  plugin,
  revive_payload_server_MVtmlZaQpj6ApFmshWfUWl5PehCebzaBf2NuRMiIbms,
  components_plugin_z4hgvsiddfKkfXTP6M8M4zG5Cb7sGnDhcryKVM45Di4
];
const firstNonUndefined = (...args) => args.find((arg) => arg !== void 0);
// @__NO_SIDE_EFFECTS__
function defineNuxtLink(options) {
  const componentName = options.componentName || "NuxtLink";
  function isHashLinkWithoutHashMode(link) {
    return typeof link === "string" && link.startsWith("#");
  }
  function resolveTrailingSlashBehavior(to, resolve, trailingSlash) {
    const effectiveTrailingSlash = trailingSlash ?? options.trailingSlash;
    if (!to || effectiveTrailingSlash !== "append" && effectiveTrailingSlash !== "remove") {
      return to;
    }
    if (typeof to === "string") {
      return applyTrailingSlashBehavior(to, effectiveTrailingSlash);
    }
    const path = "path" in to && to.path !== void 0 ? to.path : resolve(to).path;
    const resolvedPath = {
      ...to,
      name: void 0,
      // named routes would otherwise always override trailing slash behavior
      path: applyTrailingSlashBehavior(path, effectiveTrailingSlash)
    };
    return resolvedPath;
  }
  function useNuxtLink(props) {
    const router = useRouter();
    const config = /* @__PURE__ */ useRuntimeConfig();
    const hasTarget = computed(() => !!props.target && props.target !== "_self");
    const isAbsoluteUrl = computed(() => {
      const path = props.to || props.href || "";
      return typeof path === "string" && hasProtocol(path, { acceptRelative: true });
    });
    const builtinRouterLink = resolveComponent("RouterLink");
    const useBuiltinLink = builtinRouterLink && typeof builtinRouterLink !== "string" ? builtinRouterLink.useLink : void 0;
    const isExternal = computed(() => {
      if (props.external) {
        return true;
      }
      const path = props.to || props.href || "";
      if (typeof path === "object") {
        return false;
      }
      return path === "" || isAbsoluteUrl.value;
    });
    const to = computed(() => {
      const path = props.to || props.href || "";
      if (isExternal.value) {
        return path;
      }
      return resolveTrailingSlashBehavior(path, router.resolve, props.trailingSlash);
    });
    const link = isExternal.value ? void 0 : useBuiltinLink?.({ ...props, to });
    const href = computed(() => {
      const effectiveTrailingSlash = props.trailingSlash ?? options.trailingSlash;
      if (!to.value || isAbsoluteUrl.value || isHashLinkWithoutHashMode(to.value)) {
        return to.value;
      }
      if (isExternal.value) {
        const path = typeof to.value === "object" && "path" in to.value ? resolveRouteObject(to.value) : to.value;
        const href2 = typeof path === "object" ? router.resolve(path).href : path;
        return applyTrailingSlashBehavior(href2, effectiveTrailingSlash);
      }
      if (typeof to.value === "object") {
        return router.resolve(to.value)?.href ?? null;
      }
      return applyTrailingSlashBehavior(joinURL(config.app.baseURL, to.value), effectiveTrailingSlash);
    });
    return {
      to,
      hasTarget,
      isAbsoluteUrl,
      isExternal,
      //
      href,
      isActive: link?.isActive ?? computed(() => to.value === router.currentRoute.value.path),
      isExactActive: link?.isExactActive ?? computed(() => to.value === router.currentRoute.value.path),
      route: link?.route ?? computed(() => router.resolve(to.value)),
      async navigate(_e) {
        await navigateTo(href.value, { replace: props.replace, external: isExternal.value || hasTarget.value });
      }
    };
  }
  return defineComponent({
    name: componentName,
    props: {
      // Routing
      to: {
        type: [String, Object],
        default: void 0,
        required: false
      },
      href: {
        type: [String, Object],
        default: void 0,
        required: false
      },
      // Attributes
      target: {
        type: String,
        default: void 0,
        required: false
      },
      rel: {
        type: String,
        default: void 0,
        required: false
      },
      noRel: {
        type: Boolean,
        default: void 0,
        required: false
      },
      // Prefetching
      prefetch: {
        type: Boolean,
        default: void 0,
        required: false
      },
      prefetchOn: {
        type: [String, Object],
        default: void 0,
        required: false
      },
      noPrefetch: {
        type: Boolean,
        default: void 0,
        required: false
      },
      // Styling
      activeClass: {
        type: String,
        default: void 0,
        required: false
      },
      exactActiveClass: {
        type: String,
        default: void 0,
        required: false
      },
      prefetchedClass: {
        type: String,
        default: void 0,
        required: false
      },
      // Vue Router's `<RouterLink>` additional props
      replace: {
        type: Boolean,
        default: void 0,
        required: false
      },
      ariaCurrentValue: {
        type: String,
        default: void 0,
        required: false
      },
      // Edge cases handling
      external: {
        type: Boolean,
        default: void 0,
        required: false
      },
      // Slot API
      custom: {
        type: Boolean,
        default: void 0,
        required: false
      },
      // Behavior
      trailingSlash: {
        type: String,
        default: void 0,
        required: false
      }
    },
    useLink: useNuxtLink,
    setup(props, { slots }) {
      const router = useRouter();
      const { to, href, navigate, isExternal, hasTarget, isAbsoluteUrl } = useNuxtLink(props);
      shallowRef(false);
      const el = void 0;
      const elRef = void 0;
      async function prefetch(nuxtApp = useNuxtApp()) {
        {
          return;
        }
      }
      return () => {
        if (!isExternal.value && !hasTarget.value && !isHashLinkWithoutHashMode(to.value)) {
          const routerLinkProps = {
            ref: elRef,
            to: to.value,
            activeClass: props.activeClass || options.activeClass,
            exactActiveClass: props.exactActiveClass || options.exactActiveClass,
            replace: props.replace,
            ariaCurrentValue: props.ariaCurrentValue,
            custom: props.custom
          };
          if (!props.custom) {
            routerLinkProps.rel = props.rel || void 0;
          }
          return h(
            resolveComponent("RouterLink"),
            routerLinkProps,
            slots.default
          );
        }
        const target = props.target || null;
        const rel = firstNonUndefined(
          // converts `""` to `null` to prevent the attribute from being added as empty (`rel=""`)
          props.noRel ? "" : props.rel,
          options.externalRelAttribute,
          /*
          * A fallback rel of `noopener noreferrer` is applied for external links or links that open in a new tab.
          * This solves a reverse tabnapping security flaw in browsers pre-2021 as well as improving privacy.
          */
          isAbsoluteUrl.value || hasTarget.value ? "noopener noreferrer" : ""
        ) || null;
        if (props.custom) {
          if (!slots.default) {
            return null;
          }
          return slots.default({
            href: href.value,
            navigate,
            prefetch,
            get route() {
              if (!href.value) {
                return void 0;
              }
              const url = new URL(href.value, "http://localhost");
              return {
                path: url.pathname,
                fullPath: url.pathname,
                get query() {
                  return parseQuery(url.search);
                },
                hash: url.hash,
                params: {},
                name: void 0,
                matched: [],
                redirectedFrom: void 0,
                meta: {},
                href: href.value
              };
            },
            rel,
            target,
            isExternal: isExternal.value || hasTarget.value,
            isActive: false,
            isExactActive: false
          });
        }
        return h("a", {
          ref: el,
          href: href.value || null,
          // converts `""` to `null` to prevent the attribute from being added as empty (`href=""`)
          rel,
          target,
          onClick: (event) => {
            if (isExternal.value || hasTarget.value) {
              return;
            }
            event.preventDefault();
            return props.replace ? router.replace(href.value) : router.push(href.value);
          }
        }, slots.default?.());
      };
    }
  });
}
const __nuxt_component_0 = /* @__PURE__ */ defineNuxtLink(nuxtLinkDefaults);
function applyTrailingSlashBehavior(to, trailingSlash) {
  const normalizeFn = trailingSlash === "append" ? withTrailingSlash : withoutTrailingSlash;
  const hasProtocolDifferentFromHttp = hasProtocol(to) && !to.startsWith("http");
  if (hasProtocolDifferentFromHttp) {
    return to;
  }
  return normalizeFn(to, true);
}
const _imports_0 = "" + __buildAssetsURL("logo-quitus.BXKZnO38.png");
const currentLanguage = ref("es");
const translations = {
  es: {
    // Header & Navigation
    "nav.inicio": "Inicio",
    "nav.nosotros": "Nosotros",
    "nav.vehiculos": "Vehículos",
    "nav.ofertas": "Ofertas",
    "nav.blog": "Blog",
    "nav.contacto": "Contacto",
    "nav.login": "Iniciar Sesión",
    "nav.logout": "Cerrar Sesión",
    "nav.admin": "Administrador",
    // Home Page
    "home.title": "Renta de Autos en Ecuador",
    "home.subtitle": "La mejor opción para rentar vehículos de calidad",
    "home.description": "Encuentra el vehículo perfecto para tu viaje con precios competitivos y servicio de primera clase",
    "home.cta": "Rentar Ahora",
    "home.featured": "Vehículos Destacados",
    "home.why_us": "¿Por qué elegir Quitus?",
    "home.quality": "Vehículos de Calidad",
    "home.prices": "Precios Competitivos",
    "home.service": "Servicio Excelente",
    "home.book_vehicle": "Reserva tu vehículo ideal",
    "home.pickup_location": "Lugar de retiro",
    "home.dropoff_location": "Lugar de entrega",
    "home.select_location": "Selecciona una ubicación",
    "home.same_as_pickup": "Mismo que retiro",
    "home.pickup_date": "Fecha Retiro",
    "home.pickup_time": "Hora Retiro",
    "home.dropoff_date": "Fecha Entrega",
    "home.dropoff_time": "Hora Entrega",
    "home.search_button": "Buscar Auto",
    "home.current_time": "Hora actual (Ecuador)",
    "home.time_blocked": "⚠️ Solo se permiten horas desde la actual",
    "home.time_available": "✓ Todas las horas disponibles",
    "home.fleet_title": "Nuestra Flota Destacada",
    "home.fleet_subtitle": "Modelos recientes, revisados y listos para viajar.",
    "home.daily_rate": "Tarifa diaria desde",
    "home.view_details": "Ver detalles",
    "home.testimonials_title": "Lo que dicen nuestros clientes",
    "home.all_testimonials": "Ver todas las opiniones en Google",
    // Vehicles Page
    "vehicles.title": "Nuestros Vehículos",
    "vehicles.subtitle": "Encuentra el auto perfecto para tu necesidad",
    "vehicles.search": "Buscar vehículos...",
    "vehicles.filter_type": "Tipo de Vehículo",
    "vehicles.filter_price": "Rango de Precio",
    "vehicles.daily_price": "Precio por Día",
    "vehicles.view_details": "Ver Detalles",
    "vehicles.rent": "Rentar",
    "vehicles.no_results": "No se encontraron vehículos",
    "vehicles.seats": "Asientos",
    "vehicles.luggage": "Maletas",
    "vehicles.transmission": "Transmisión",
    "vehicles.ac": "A/C",
    "vehicles.per_day": "/día",
    "vehicles.total": "Total:",
    "vehicles.select_date": "Selecciona fechas",
    // Reservation Process
    "reservation.title": "Reserva tu Vehículo",
    "reservation.select_vehicle": "Seleccionar Vehículo",
    "reservation.dates": "Fechas de Renta",
    "reservation.start_date": "Fecha de Inicio",
    "reservation.end_date": "Fecha de Fin",
    "reservation.days": "Días",
    "reservation.total_price": "Precio Total",
    "reservation.personal_info": "Información Personal",
    "reservation.name": "Nombre Completo",
    "reservation.email": "Correo Electrónico",
    "reservation.phone": "Teléfono",
    "reservation.document": "Número de Documento",
    "reservation.driver_license": "Número de Licencia",
    "reservation.address": "Dirección",
    "reservation.city": "Ciudad",
    "reservation.country": "País",
    "reservation.special_requests": "Solicitudes Especiales",
    "reservation.continue": "Continuar",
    "reservation.confirm": "Confirmar Reserva",
    "reservation.success": "Reserva confirmada exitosamente",
    "reservation.error": "Error al procesar la reserva",
    "reservation.step": "Paso 2 de 4: Resumen del Alquiler",
    "reservation.next_step": "Siguiente: Pago",
    "reservation.summary_title": "Resumen y Reserva",
    "reservation.summary_desc": "Complete su reserva revisando los detalles a continuación.",
    "reservation.vehicle_selected": "Vehículo Seleccionado",
    "reservation.change_vehicle": "Cambiar",
    "reservation.or_similar": "• o similar",
    "reservation.free_cancellation": "Cancelación Gratuita",
    "reservation.trip_details": "Detalles del Viaje",
    "reservation.edit_trip": "Editar",
    "reservation.pickup": "Retiro",
    "reservation.dropoff": "Devolución",
    "reservation.not_specified": "No especificado",
    "reservation.extras_coverage": "Extras y Coberturas",
    "reservation.select_insurance": "Seleccione su Seguro",
    "reservation.insurance_a": "Continuar sin protección",
    "reservation.insurance_a_coverage": "Franquicia: Hasta el valor total del vehículo.",
    "reservation.insurance_a_details": "El cliente será responsable por daños o robo hasta el valor total del vehículo, más gastos administrativos. La cobertura de su seguro personal o tarjeta de crédito podría no aplicar o no cubrir el 100% del alquiler.",
    "reservation.insurance_b": "Protección (CDW)",
    "reservation.insurance_b_coverage": "Cobertura Básica",
    "reservation.insurance_b_details": "Franquicia: Hasta $1,500\nEl CDW reduce la responsabilidad del cliente por daños al vehículo ocasionados por colisión o accidente, hasta un monto máximo de $1,400.00 por evento, conforme a las condiciones del contrato.\nNo cubre daños por mal uso, Accesorios, daños mecánicos, interiores, llantas, vidrios",
    "reservation.insurance_c": "Protección (MDW)",
    "reservation.insurance_c_coverage": "Deducible Reducido",
    "reservation.insurance_c_details": "Franquicia por colisión: Hasta $800\nDeducible por pérdida total: 17% del valor comercial del vehículo\nEl MDW reduce la responsabilidad del cliente en caso de daños por colisión hasta un máximo de $700.00 por evento. En caso de pérdida total, el deducible aplicable se reduce al 15% del valor comercial del vehículo, conforme a las condiciones del contrato.\nNo cubre daños por mal uso, Accesorios, daños mecánicos, interiores, llantas, vidrios",
    "reservation.insurance_d": "",
    "reservation.insurance_d_coverage": "",
    "reservation.insurance_d_details": "",
    "reservation.insurance_more_info": "más información....",
    "reservation.additionals": "Adicionales",
    "reservation.baby_seat": "Silla de Bebé",
    "reservation.baby_seat_desc": "Obligatorio para < 12kg",
    "reservation.extra_driver": "Conductor Adicional",
    "reservation.extra_driver_desc": "Comparte la conducción",
    "reservation.driver_info": "Información del Conductor",
    "reservation.driver_first_name": "Nombre",
    "reservation.driver_last_name": "Apellido",
    "reservation.driver_email": "Correo Electrónico",
    "reservation.driver_phone": "Número de Teléfono",
    "reservation.age_confirmation": "El conductor tiene entre 25 y 70 años",
    "reservation.price_breakdown": "Desglose de Precios",
    "reservation.vehicle_rental": "Alquiler del Vehículo",
    "reservation.insurance": "Seguro",
    "reservation.additionals_price": "Adicionales",
    "reservation.taxes_fees": "Impuestos y Tasas",
    "reservation.online_discount": "Descuento Online",
    "reservation.summary_total_price": "Precio Total",
    "reservation.continue_reservation": "Continuar con la reserva",
    "reservation.secure_ssl": "Pago Seguro SSL",
    "reservation.need_help": "¿Necesita ayuda?",
    "reservation.help_desc": "Nuestro equipo de soporte está disponible 24/7.",
    "reservation.contact_support": "Contactar Soporte",
    // Ofertas Page
    "offers.title": "Ofertas Especiales",
    "offers.subtitle": "Aprovecha nuestras promociones",
    "offers.valid_until": "Válido hasta",
    "offers.discount": "Descuento",
    "offers.valid": "Activa",
    "offers.expired": "Expirada",
    // Blog Page
    "blog.title": "Blog",
    "blog.subtitle": "Tips y consejos sobre viajes y autos",
    "blog.read_more": "Leer Más",
    "blog.posted_on": "Publicado el",
    "blog.author": "Autor",
    // Contact Page
    "contact.title": "Contacto",
    "contact.subtitle": "Ponte en contacto con nosotros",
    "contact.name": "Nombre",
    "contact.email": "Email",
    "contact.phone": "Teléfono",
    "contact.subject": "Asunto",
    "contact.message": "Mensaje",
    "contact.send": "Enviar",
    "contact.sent": "Mensaje enviado correctamente",
    "contact.error": "Error al enviar el mensaje",
    "contact.phone_number": "+593 2 3456789",
    "contact.address": "Quito, Ecuador",
    // Footer
    "footer.about": "Acerca de",
    "footer.services": "Servicios",
    "footer.company": "Empresa",
    "footer.social": "Síguenos",
    "footer.rights": "Todos los derechos reservados",
    "footer.terms": "Términos y Condiciones",
    "footer.privacy": "Política de Privacidad",
    "footer.description": "La mejor plataforma para rentar vehículos en Ecuador con seguridad, transparencia y precios competitivos.",
    "footer.quick_links": "Enlaces Rápidos",
    "footer.our_vehicles": "Nuestros Vehículos",
    "footer.special_offers": "Ofertas Especiales",
    "footer.blog": "Blog",
    "footer.contact_us": "Contactanos",
    "footer.about_us": "Sobre Nosotros",
    "footer.support": "Soporte",
    "footer.faq": "Preguntas Frecuentes",
    "footer.help_center": "Centro de Ayuda",
    "footer.customer_service": "Servicio al Cliente",
    "footer.contact": "Contacto",
    "footer.address": "Amazonas N49-179 y Juan Holguín, frente al parque Bicentenario, Quito - Ecuador",
    "footer.phone": "+593-6041021",
    "footer.email": "info@alquilerautosquitoecuador.com",
    "footer.copyright": "© 2026 Quitus Rent a Car. Todos los derechos reservados.",
    "footer.made_with": "Hecho con ❤️ para un mejor servicio de renta de autos para ti",
    // UI Labels (for both static and dynamic use)
    "label.filters": "Filtros",
    "label.reset_all": "Restablecer todo",
    "label.price_range": "Rango de Precios (por Día)",
    "label.vehicle_type": "Tipo de Vehículo",
    "label.transmission": "Transmisión",
    "label.features": "Características",
    "label.pickup_dropoff": "Recogida / Devolución",
    "label.dates": "Fechas",
    "label.edit_search": "Editar Búsqueda",
    "label.days": "días",
    "label.no_selected": "No seleccionado",
    "label.apply": "Aplicar",
    "label.view_details": "Ver Detalles",
    "label.rent": "Rentar",
    "label.quick_links": "Enlaces Rápidos",
    "label.our_vehicles": "Nuestros Vehículos",
    "label.special_offers": "Ofertas Especiales",
    "label.contact_us": "Contactanos",
    "label.about_us": "Sobre Nosotros",
    "label.support": "Soporte",
    "label.faq": "Preguntas Frecuentes",
    "label.help_center": "Centro de Ayuda",
    "label.customer_service": "Servicio al Cliente",
    "label.contact": "Contacto",
    "label.available_vehicles": "Vehículos Disponibles",
    "label.found": "Encontrados",
    "label.price_includes": "Los precios incluyen impuestos y seguros.",
    "label.sort_by": "Ordenar por:",
    "label.recommended": "Recomendado",
    "label.price_low_to_high": "Precio: Bajo a Alto",
    "label.price_high_to_low": "Precio: Alto a Bajo",
    // Login Page
    "login.title": "Bienvenido de nuevo",
    "login.subtitle": "Ingresa tus datos para continuar tu viaje.",
    "login.email_label": "Correo electrónico",
    "login.password_label": "Contraseña",
    "login.email_placeholder": "hola@quitus.com",
    "login.password_placeholder": "••••••••",
    "login.forgot_password": "¿Olvidaste tu contraseña?",
    "login.submit_button": "Iniciar Sesión",
    "login.submitting": "Iniciando sesión...",
    "login.signup_text": "¿Primera vez en Quitus?",
    "login.signup_link": "Crea una cuenta gratis",
    "login.support": "¿Necesitas ayuda? Contacta soporte",
    "login.safe_booking": "Reserva Segura",
    "login.explore_title": "Explora el mundo sin límites",
    "login.explore_subtitle": "Únete a Quitus y accede a la flota más moderna y segura del mercado con beneficios exclusivos para miembros.",
    "login.invalid_credentials": "Credenciales inválidas. Por favor intenta de nuevo.",
    "login.complete_fields": "Por favor completa todos los campos",
    "login.success": "¡Bienvenido {name}!",
    "login.error": "Error al iniciar sesión. Por favor, intenta de nuevo.",
    "login.server_error": "Error al conectar con el servidor",
    // Register Page
    "register.step": "Paso 3 de 4: Registro",
    "register.title": "Crea tu Cuenta",
    "register.subtitle": "Completa tu información para finalizar el registro",
    "register.next_step": "Siguiente: Pago",
    "register.first_name": "Nombre",
    "register.first_name_placeholder": "Ej. Juan",
    "register.last_name": "Apellido",
    "register.last_name_placeholder": "Ej. Pérez",
    "register.email_label": "Correo Electrónico",
    "register.email_placeholder": "nombre@ejemplo.com",
    "register.phone_label": "Teléfono",
    "register.phone_placeholder": "99 999 9999",
    "register.doc_type": "Tipo de Documento",
    "register.doc_number": "Número de Documento",
    "register.doc_number_placeholder": "Ej. 1700000000",
    "register.flight_number": "Número de Vuelo",
    "register.flight_number_placeholder": "Ej. AA123 (opcional)",
    "register.flight_number_optional": "Campo opcional - proporciona tu número de vuelo si deseas coordinación especial",
    "register.doc_type_id": "Cédula",
    "register.doc_type_passport": "Pasaporte",
    "register.doc_type_ruc": "RUC",
    "register.agree_terms": "Acepto los Términos y Condiciones",
    "register.agree_privacy": "Acepto la Política de Privacidad",
    "register.agree_offers": "Quiero recibir ofertas exclusivas y novedades",
    "register.view_requirements": "Ver requisitos",
    "register.requirements_title": "Requisitos para Rentar",
    "register.req_age": "Edad Mínima",
    "register.req_age_desc": "Debes tener más de 18 años para poder rentar un vehículo con Quitus Rent a Car.",
    "register.req_credit_card": "Tarjeta de Crédito",
    "register.req_credit_card_desc": "Necesitas una tarjeta de crédito válida con un cupo disponible mínimo de $2,000 USD.",
    "register.req_nationality": "Nacionalidad",
    "register.req_nationality_desc": "Puedes ser ecuatoriano o extranjero. Aceptamos rentas a ciudadanos de cualquier nacionalidad.",
    "register.req_driver_license": "Licencia de Conducir",
    "register.req_driver_license_desc": "Debes poseer una licencia de conducir vigente, ya sea nacional o del país donde resides.",
    "register.close_modal": "Cerrar",
    "register.understand": "Entendido",
    "register.security_info": "Tu información está protegida con encriptación SSL de 256 bits.",
    "register.continue_button": "CONTINUAR AL PAGO",
    "register.registering": "Registrando...",
    "register.existing_user": "¿Ya tienes una cuenta?",
    "register.login_link": "Inicia Sesión",
    "register.summary": "Resumen de tu Reserva",
    "register.pickup_label": "Recogida",
    "register.dropoff_label": "Devolución",
    "register.total_estimate": "Total estimado",
    "register.safe_payment": "Pago Seguro",
    "register.support_24": "Soporte 24/7",
    "register.error_terms": "Debe aceptar los términos y condiciones",
    "register.error_privacy": "Debe aceptar la política de privacidad",
    "register.error_creation": "Error al crear la cuenta. Por favor intenta de nuevo.",
    "register.error_submit": "Error al registrarse. Por favor intenta de nuevo.",
    // Payment Page
    "payment.step": "Paso 4 de 4: Pago",
    "payment.final": "Final del Proceso",
    "payment.title": "Pago Seguro",
    "payment.subtitle": "Complete su reserva de forma segura. Su conexión está encriptada.",
    "payment.method": "Método de Pago",
    "payment.method_card": "Tarjeta",
    "payment.method_paypal": "PayPal",
    "payment.method_later": "Pagar Después",
    "payment.billing": "Dirección de Facturación",
    "payment.cardholder": "Nombre en la tarjeta",
    "payment.cardholder_placeholder": "ej. Juan Pérez",
    "payment.cardnumber": "Número de tarjeta",
    "payment.cardnumber_placeholder": "0000 0000 0000 0000",
    "payment.expiry": "Fecha de expiración",
    "payment.expiry_placeholder": "MM / AA",
    "payment.cvv": "CVV",
    "payment.cvv_placeholder": "123",
    "payment.same_address": "Misma dirección que la licencia de conducir",
    "payment.promo_code": "¿Tiene un código promocional?",
    "payment.promo_input": "Ingresar código",
    "payment.apply": "Aplicar",
    "payment.summary": "Resumen del Pedido",
    "payment.rental": "Alquiler ({days} días)",
    "payment.insurance": "Seguro",
    "payment.extras": "Extras",
    "payment.taxes": "Impuestos (15%)",
    "payment.discount": "Descuento",
    "payment.total": "Total:",
    "payment.pickup": "Recogida:",
    "payment.dropoff": "Devolución:",
    "payment.duration": "Duración:",
    "payment.days": "días",
    "payment.button": "CONFIRMAR PAGO",
    "payment.processing": "Procesando...",
    "payment.processing_text": "Procesando tu reserva...",
    "payment.success": "¡Reserva completada exitosamente! Redirigiendo...",
    "payment.invalid_promo": "Código promocional no válido",
    "payment.error_fields": "Por favor completa todos los campos de la tarjeta",
    "payment.error_card": "Completa los datos de la tarjeta",
    "payment.error_process": "Error al procesar el pago. Por favor intenta de nuevo.",
    "payment.error_reservation": "Error procesando la reserva",
    "payment.secure_badge": "Pago 100% seguro con encriptación SSL",
    "payment.cvv_tooltip": "3 dígitos en el reverso de la tarjeta",
    // Contact Page
    "contact.title": "Contactanos",
    "contact.subtitle": "Estamos aquí para ayudarte. Envíanos tu mensaje",
    "contact.phone": "Teléfono",
    "contact.location": "Ubicación",
    "contact.hours": "Horario",
    "contact.form_title": "Formulario de Contacto",
    "contact.name_label": "Nombre",
    "contact.name_placeholder": "Tu nombre",
    "contact.email_label": "Email",
    "contact.email_placeholder": "tu@email.com",
    "contact.phone_label": "Teléfono (Opcional)",
    "contact.phone_placeholder": "+593 9 XXXX XXXX",
    "contact.subject_label": "Asunto",
    "contact.subject_placeholder": "Selecciona un asunto",
    "contact.subject_general": "Consulta General",
    "contact.subject_booking": "Problemas con Reserva",
    "contact.subject_support": "Soporte Técnico",
    "contact.subject_suggestions": "Sugerencias",
    "contact.subject_complaint": "Reclamo",
    "contact.subject_partnership": "Asociación Empresarial",
    "contact.message_label": "Mensaje",
    "contact.message_placeholder": "Cuéntanos cómo podemos ayudarte",
    "contact.privacy_accept": "He leído y acepto la",
    "contact.privacy_policy": "política de privacidad",
    "contact.submit_button": "Enviar Mensaje",
    "contact.sending": "Enviando...",
    "contact.success_message": "¡Mensaje enviado exitosamente! Nos pondremos en contacto pronto.",
    "contact.error_default": "Error al enviar el mensaje. Por favor, intenta de nuevo.",
    // About Page (Nosotros)
    "about.hero_badge": "Sobre Nosotros",
    "about.hero_title_1": "Más que un alquiler,",
    "about.hero_title_2": "tu compañero de viaje",
    "about.hero_description": "Conoce la historia detrás de Quitus Rent a Car y nuestro compromiso inquebrantable con tu seguridad y comodidad en cada kilómetro que recorres por el Ecuador.",
    "about.story_title": "Nuestra Historia",
    "about.story_p1": "Fundada en el corazón de Quito, Quitus Rent a Car nació de una simple observación: alquilar un auto no debería ser complicado ni estresante.",
    "about.story_p2": "Comenzamos con una flota modesta de cinco vehículos y una promesa clara: tratar a cada cliente como si fuera de nuestra familia. A lo largo de los años, hemos crecido gracias a la confianza de miles de viajeros que nos eligen no solo por nuestros autos modernos, sino por nuestra transparencia y calidez humana.",
    "about.story_p3": "Hoy, somos un referente en movilidad turística y corporativa en Ecuador, conectando destinos y creando experiencias memorables.",
    "about.experience": "Años de experiencia",
    "about.happy_clients": "Clientes felices",
    "about.quote": '"La excelencia no es un acto, es un hábito."',
    "about.identity_title": "Nuestra Identidad",
    "about.identity_description": "Somos una empresa ecuatoriana dedicada a brindar soluciones de movilidad con los más altos estándares de calidad internacional.",
    "about.mission_title": "Misión",
    "about.mission_desc": "Ofrecer libertad de movimiento con seguridad y confianza, garantizando vehículos en óptimas condiciones y un servicio personalizado.",
    "about.vision_title": "Visión",
    "about.vision_desc": "Ser la rentadora de autos líder en Ecuador, reconocida por nuestra innovación, sostenibilidad y excelencia inquebrantable en el servicio.",
    "about.values_title": "Valores",
    "about.values_desc": "Honestidad, Puntualidad y Seguridad son los pilares fundamentales que mueven a cada miembro de nuestro equipo día a día.",
    "about.team_subtitle": "El Equipo",
    "about.team_title": "Conoce a quienes hacen posible tu viaje",
    "about.team_view_all": "Ver todo el equipo",
    "about.testimonials_title": "Lo que dicen nuestros clientes",
    "about.testimonials_subtitle": "La confianza se construye con experiencias reales.",
    "about.testimonial_1": '"El proceso de alquiler fue increíblemente rápido y el auto estaba impecable. Definitivamente los usaré en mi próximo viaje a Quito."',
    "about.testimonial_1_author": "Roberto Gómez",
    "about.testimonial_1_type": "Turista Nacional",
    "about.testimonial_2": '"Excelente servicio al cliente. Tuvimos un pequeño percance con una llanta y nos ayudaron inmediatamente. Muy recomendados."',
    "about.testimonial_2_author": "Laura Martínez",
    "about.testimonial_2_type": "Viaje de Negocios",
    "about.testimonial_3": '"Precios transparentes y sin sorpresas ocultas. Me gustó mucho la atención personalizada de Javier al entregar el auto."',
    "about.testimonial_3_author": "David Smith",
    "about.testimonial_3_type": "Turista Internacional",
    "about.cta_title": "¿Listo para empezar tu aventura?",
    "about.cta_description": "Explora nuestra flota de vehículos modernos y encuentra el compañero perfecto para tu próximo viaje por Ecuador.",
    "about.cta_button_fleet": "Ver Flota",
    "about.cta_button_contact": "Contáctanos",
    "about.copyright": "© 2026 Quitus Rent a Car. Todos los derechos reservados.",
    // WhatsApp Widget
    "whatsapp.title": "Contactar por WhatsApp",
    "whatsapp.message": "Ingresa tus datos para iniciar una conversación con nosotros",
    "whatsapp.name_label": "Nombre Completo",
    "whatsapp.name_placeholder": "Tu nombre",
    "whatsapp.email_label": "Correo Electrónico",
    "whatsapp.email_placeholder": "tu@email.com",
    "whatsapp.country": "País",
    "whatsapp.north_america": "América del Norte",
    "whatsapp.central_america": "América Central",
    "whatsapp.south_america": "América del Sur",
    "whatsapp.europe": "Europa",
    "whatsapp.phone_label": "Número de WhatsApp",
    "whatsapp.phone_placeholder": "995381805",
    "whatsapp.phone_hint": "Ejemplo: 995381805 (sin 0 inicial ni espacios)",
    "whatsapp.send_button": "Enviar a WhatsApp",
    "whatsapp.sending": "Enviando...",
    "whatsapp.close": "Cerrar",
    "whatsapp.error_name_required": "Por favor ingresa tu nombre",
    "whatsapp.error_email_required": "Por favor ingresa tu correo electrónico",
    "whatsapp.error_email_invalid": "Por favor ingresa un correo válido",
    "whatsapp.error_country_required": "Por favor selecciona tu país",
    "whatsapp.error_phone_required": "Por favor ingresa tu número de WhatsApp",
    "whatsapp.error_phone_invalid": "Por favor ingresa un número válido (7-15 dígitos sin espacios)",
    "whatsapp.success": "Contacto guardado exitosamente. ¡Abriendo WhatsApp!",
    "whatsapp.error": "Error al registrar contacto. Por favor intenta de nuevo.",
    // Reservations/Admin Page
    "admin.reservations.title": "Gestionar Reservas",
    "admin.reservations.back": "Volver al Dashboard",
    "admin.reservations.filters": "Filtros",
    "admin.reservations.status": "Estado",
    "admin.reservations.all": "Todos",
    "admin.reservations.pending": "Pendiente",
    "admin.reservations.confirmed": "Confirmada",
    "admin.reservations.completed": "Completada",
    "admin.reservations.cancelled": "Cancelada",
    "admin.reservations.search": "Buscar por usuario o número",
    "admin.reservations.from": "Desde",
    "admin.reservations.to": "Hasta",
    "admin.reservations.number": "Nº Reserva",
    "admin.reservations.user": "Usuario",
    "admin.reservations.vehicle": "Vehículo",
    "admin.reservations.dates": "Fechas",
    "admin.reservations.total": "Total",
    "admin.reservations.state": "Estado",
    "admin.reservations.actions": "Acciones",
    "admin.reservations.edit": "Editar",
    "admin.reservations.delete": "Eliminar",
    "admin.reservations.none": "No hay reservas",
    "admin.reservations.confirm_delete": "¿Estás seguro de que quieres eliminar esta reserva?",
    "admin.reservations.deleted": "Reserva eliminada",
    "admin.reservations.summary": "Resumen del Pedido",
    "admin.reservations.pickup": "Recogida:",
    "admin.reservations.dropoff": "Devolución:",
    "admin.reservations.duration": "Duración:",
    // Login & Register (General)
    "auth.login": "Iniciar Sesión",
    "auth.register": "Registrarse",
    "auth.email": "Correo Electrónico",
    "auth.password": "Contraseña",
    "auth.confirm_password": "Confirmar Contraseña",
    "auth.forgot_password": "¿Olvidó su contraseña?",
    "auth.no_account": "¿No tienes cuenta?",
    "auth.have_account": "¿Ya tienes cuenta?",
    "auth.login_success": "Sesión iniciada correctamente",
    "auth.register_success": "Registro exitoso",
    "auth.login_error": "Error al iniciar sesión",
    "auth.register_error": "Error al registrarse",
    // Pagination & Common
    "common.previous": "Anterior",
    "common.next": "Siguiente",
    "common.loading": "Cargando...",
    "common.error": "Error",
    "common.success": "Éxito",
    "common.cancel": "Cancelar",
    "common.save": "Guardar",
    "common.delete": "Eliminar",
    "common.edit": "Editar",
    "common.back": "Volver",
    // Form Validation Messages
    "validation.value_required": "Este campo es requerido",
    "validation.value_invalid": "Este valor no es válido",
    "validation.email_invalid": "Por favor ingresa un correo electrónico válido",
    "validation.phone_invalid": "Por favor ingresa un número de teléfono válido",
    "validation.min_length": "Debe tener al menos {count} caracteres",
    "validation.max_length": "No puede exceder {count} caracteres",
    "validation.number_required": "Este campo requiere un número",
    "validation.date_required": "Por favor selecciona una fecha",
    "validation.time_required": "Por favor selecciona una hora"
  },
  en: {
    // Header & Navigation
    "nav.inicio": "Home",
    "nav.nosotros": "About Us",
    "nav.vehiculos": "Vehicles",
    "nav.ofertas": "Offers",
    "nav.blog": "Blog",
    "nav.contacto": "Contact",
    "nav.login": "Login",
    "nav.logout": "Logout",
    "nav.admin": "Admin",
    // Home Page
    "home.title": "Car Rental in Ecuador",
    "home.subtitle": "The best option for renting quality vehicles",
    "home.description": "Find the perfect vehicle for your trip with competitive prices and first-class service",
    "home.cta": "Rent Now",
    "home.featured": "Featured Vehicles",
    "home.why_us": "Why Choose Quitus?",
    "home.quality": "Quality Vehicles",
    "home.prices": "Competitive Prices",
    "home.service": "Excellent Service",
    "home.book_vehicle": "Book your ideal vehicle",
    "home.pickup_location": "Pickup Location",
    "home.dropoff_location": "Return Location",
    "home.select_location": "Select a location",
    "home.same_as_pickup": "Same as pickup",
    "home.pickup_date": "Pickup Date",
    "home.pickup_time": "Pickup Time",
    "home.dropoff_date": "Return Date",
    "home.dropoff_time": "Return Time",
    "home.search_button": "Search Car",
    "home.current_time": "Current time (Ecuador)",
    "home.time_blocked": "⚠️ Only hours from current time are allowed",
    "home.time_available": "✓ All hours available",
    "home.fleet_title": "Our Featured Fleet",
    "home.fleet_subtitle": "Recent models, inspected and ready to travel.",
    "home.daily_rate": "Daily rate from",
    "home.view_details": "View details",
    "home.testimonials_title": "What our customers say",
    "home.all_testimonials": "See all reviews on Google",
    // Vehicles Page
    "vehicles.title": "Our Vehicles",
    "vehicles.subtitle": "Find the perfect car for your needs",
    "vehicles.search": "Search vehicles...",
    "vehicles.filter_type": "Vehicle Type",
    "vehicles.filter_price": "Price Range",
    "vehicles.daily_price": "Price per Day",
    "vehicles.view_details": "View Details",
    "vehicles.rent": "Rent",
    "vehicles.no_results": "No vehicles found",
    "vehicles.seats": "Seats",
    "vehicles.luggage": "Luggage",
    "vehicles.transmission": "Transmission",
    "vehicles.ac": "A/C",
    "vehicles.per_day": "/day",
    "vehicles.total": "Total:",
    "vehicles.select_date": "Select dates",
    // Reservation Process
    "reservation.title": "Reserve Your Vehicle",
    "reservation.select_vehicle": "Select Vehicle",
    "reservation.dates": "Rental Dates",
    "reservation.start_date": "Start Date",
    "reservation.end_date": "End Date",
    "reservation.days": "Days",
    "reservation.total_price": "Total Price",
    "reservation.personal_info": "Personal Information",
    "reservation.name": "Full Name",
    "reservation.email": "Email Address",
    "reservation.phone": "Phone",
    "reservation.document": "Document Number",
    "reservation.driver_license": "Driver License Number",
    "reservation.address": "Address",
    "reservation.city": "City",
    "reservation.country": "Country",
    "reservation.special_requests": "Special Requests",
    "reservation.continue": "Continue",
    "reservation.confirm": "Confirm Reservation",
    "reservation.success": "Reservation confirmed successfully",
    "reservation.error": "Error processing reservation",
    "reservation.step": "Step 2 of 4: Rental Summary",
    "reservation.next_step": "Next: Payment",
    "reservation.summary_title": "Summary & Reservation",
    "reservation.summary_desc": "Complete your reservation by reviewing the details below.",
    "reservation.vehicle_selected": "Selected Vehicle",
    "reservation.change_vehicle": "Change",
    "reservation.or_similar": "• or similar",
    "reservation.free_cancellation": "Free Cancellation",
    "reservation.trip_details": "Trip Details",
    "reservation.edit_trip": "Edit",
    "reservation.pickup": "Pickup",
    "reservation.dropoff": "Return",
    "reservation.not_specified": "Not specified",
    "reservation.extras_coverage": "Extras and Coverage",
    "reservation.select_insurance": "Select Your Insurance",
    "reservation.insurance_a": "Continue without protection",
    "reservation.insurance_a_coverage": "Deductible: Up to the total vehicle value.",
    "reservation.insurance_a_details": "The customer is responsible for damage or theft up to the total vehicle value, plus administrative expenses. Your personal insurance or credit card coverage may not apply or may not cover 100% of the rental.",
    "reservation.insurance_b": "Protection (CDW)",
    "reservation.insurance_b_coverage": "Basic Coverage",
    "reservation.insurance_b_details": "Deductible: Up to $1,500\nCDW reduces customer liability for vehicle damage caused by collision or accident, up to a maximum of $1,400.00 per event, in accordance with contract terms.\nDoes not cover damage from misuse, Accessories, mechanical damage, interior, tires, glass",
    "reservation.insurance_c": "Protection (MDW)",
    "reservation.insurance_c_coverage": "Reduced Deductible",
    "reservation.insurance_c_details": "Collision deductible: Up to $800\nTotal loss deductible: 17% of vehicle commercial value\nMDW reduces customer liability in case of collision damage up to a maximum of $700.00 per event. In case of total loss, the applicable deductible is reduced to 15% of the vehicle's commercial value, in accordance with contract terms.\nDoes not cover damage from misuse, Accessories, mechanical damage, interior, tires, glass",
    "reservation.insurance_d": "",
    "reservation.insurance_d_coverage": "",
    "reservation.insurance_d_details": "",
    "reservation.insurance_more_info": "more information....",
    "reservation.additionals": "Additionals",
    "reservation.baby_seat": "Baby Seat",
    "reservation.baby_seat_desc": "Required for < 12kg",
    "reservation.extra_driver": "Additional Driver",
    "reservation.extra_driver_desc": "Share driving",
    "reservation.driver_info": "Driver Information",
    "reservation.driver_first_name": "First Name",
    "reservation.driver_last_name": "Last Name",
    "reservation.driver_email": "Email Address",
    "reservation.driver_phone": "Phone Number",
    "reservation.age_confirmation": "Driver is between 25 and 70 years old",
    "reservation.price_breakdown": "Price Breakdown",
    "reservation.vehicle_rental": "Vehicle Rental",
    "reservation.insurance": "Insurance",
    "reservation.additionals_price": "Additionals",
    "reservation.taxes_fees": "Taxes and Fees",
    "reservation.online_discount": "Online Discount",
    "reservation.summary_total_price": "Total Price",
    "reservation.continue_reservation": "Continue with reservation",
    "reservation.secure_ssl": "Secure SSL Payment",
    "reservation.need_help": "Need help?",
    "reservation.help_desc": "Our support team is available 24/7.",
    "reservation.contact_support": "Contact Support",
    // Ofertas Page
    "offers.title": "Special Offers",
    "offers.subtitle": "Take advantage of our promotions",
    "offers.valid_until": "Valid until",
    "offers.discount": "Discount",
    "offers.valid": "Active",
    "offers.expired": "Expired",
    // Blog Page
    "blog.title": "Blog",
    "blog.subtitle": "Tips and advice about travel and cars",
    "blog.read_more": "Read More",
    "blog.posted_on": "Posted on",
    "blog.author": "Author",
    // Contact Page
    "contact.title": "Contact",
    "contact.subtitle": "Get in touch with us",
    "contact.name": "Name",
    "contact.email": "Email",
    "contact.phone": "Phone",
    "contact.subject": "Subject",
    "contact.message": "Message",
    "contact.send": "Send",
    "contact.sent": "Message sent successfully",
    "contact.error": "Error sending message",
    "contact.phone_number": "+593 2 3456789",
    "contact.address": "Quito, Ecuador",
    // Footer
    "footer.about": "About",
    "footer.services": "Services",
    "footer.company": "Company",
    "footer.social": "Follow Us",
    "footer.rights": "All rights reserved",
    "footer.terms": "Terms and Conditions",
    "footer.privacy": "Privacy Policy",
    "footer.description": "The best platform to rent vehicles in Ecuador with security, transparency and competitive prices.",
    "footer.quick_links": "Quick Links",
    "footer.our_vehicles": "Our Vehicles",
    "footer.special_offers": "Special Offers",
    "footer.blog": "Blog",
    "footer.contact_us": "Contact Us",
    "footer.about_us": "About Us",
    "footer.support": "Support",
    "footer.faq": "Frequently Asked Questions",
    "footer.help_center": "Help Center",
    "footer.customer_service": "Customer Service",
    "footer.contact": "Contact",
    "footer.address": "Amazonas N49-179 and Juan Holguín, across from Bicentennial Park, Quito - Ecuador",
    "footer.phone": "+593-6041021",
    "footer.email": "info@alquilerautosquitoecuador.com",
    "footer.copyright": "© 2026 Quitus Rent a Car. All rights reserved.",
    "footer.made_with": "Made with ❤️ for better car rental service for you",
    // UI Labels (for both static and dynamic use)
    "label.filters": "Filters",
    "label.reset_all": "Reset all",
    "label.price_range": "Price Range (per Day)",
    "label.vehicle_type": "Vehicle Type",
    "label.transmission": "Transmission",
    "label.features": "Features",
    "label.pickup_dropoff": "Pickup / Return",
    "label.dates": "Dates",
    "label.edit_search": "Edit Search",
    "label.days": "days",
    "label.no_selected": "Not selected",
    "label.apply": "Apply",
    "label.view_details": "View Details",
    "label.rent": "Rent",
    "label.quick_links": "Quick Links",
    "label.our_vehicles": "Our Vehicles",
    "label.special_offers": "Special Offers",
    "label.contact_us": "Contact Us",
    "label.about_us": "About Us",
    "label.support": "Support",
    "label.faq": "Frequently Asked Questions",
    "label.help_center": "Help Center",
    "label.customer_service": "Customer Service",
    "label.contact": "Contact",
    "label.available_vehicles": "Available Vehicles",
    "label.found": "Found",
    "label.price_includes": "Prices include taxes and insurance.",
    "label.sort_by": "Sort by:",
    "label.recommended": "Recommended",
    "label.price_low_to_high": "Price: Low to High",
    "label.price_high_to_low": "Price: High to Low",
    // Login Page
    "login.title": "Welcome back",
    "login.subtitle": "Enter your details to continue your journey.",
    "login.email_label": "Email address",
    "login.password_label": "Password",
    "login.email_placeholder": "hello@quitus.com",
    "login.password_placeholder": "••••••••",
    "login.forgot_password": "Forgot your password?",
    "login.submit_button": "Log In",
    "login.submitting": "Logging in...",
    "login.signup_text": "First time at Quitus?",
    "login.signup_link": "Create a free account",
    "login.support": "Need help? Contact support",
    "login.safe_booking": "Safe Booking",
    "login.explore_title": "Explore the world without limits",
    "login.explore_subtitle": "Join Quitus and access the most modern and secure fleet on the market with exclusive member benefits.",
    "login.invalid_credentials": "Invalid credentials. Please try again.",
    "login.complete_fields": "Please complete all fields",
    "login.success": "Welcome {name}!",
    "login.error": "Login failed. Please try again.",
    "login.server_error": "Error connecting to server",
    // Register Page
    "register.step": "Step 3 of 4: Registration",
    "register.title": "Create Your Account",
    "register.subtitle": "Complete your information to finalize registration",
    "register.next_step": "Next: Payment",
    "register.first_name": "First Name",
    "register.first_name_placeholder": "E.g. John",
    "register.last_name": "Last Name",
    "register.last_name_placeholder": "E.g. Smith",
    "register.email_label": "Email Address",
    "register.email_placeholder": "name@example.com",
    "register.phone_label": "Phone",
    "register.phone_placeholder": "(555) 000-0000",
    "register.doc_type": "Document Type",
    "register.doc_number": "Document Number",
    "register.doc_number_placeholder": "E.g. 1700000000",
    "register.flight_number": "Flight Number",
    "register.flight_number_placeholder": "E.g. AA123 (optional)",
    "register.flight_number_optional": "Optional field - provide your flight number if you want special coordination",
    "register.doc_type_id": "ID Card",
    "register.doc_type_passport": "Passport",
    "register.doc_type_ruc": "RUC",
    "register.agree_terms": "I accept the Terms and Conditions",
    "register.agree_privacy": "I accept the Privacy Policy",
    "register.agree_offers": "I want to receive exclusive offers and news",
    "register.view_requirements": "View requirements",
    "register.requirements_title": "Rental Requirements",
    "register.req_age": "Minimum Age",
    "register.req_age_desc": "You must be over 18 years old to rent a vehicle from Quitus Rent a Car.",
    "register.req_credit_card": "Credit Card",
    "register.req_credit_card_desc": "You need a valid credit card with a minimum available credit limit of $2,000 USD.",
    "register.req_nationality": "Nationality",
    "register.req_nationality_desc": "You can be Ecuadorian or foreign. We accept rentals to citizens of any nationality.",
    "register.req_driver_license": "Driver's License",
    "register.req_driver_license_desc": "You must have a valid driver's license, either national or from the country where you reside.",
    "register.close_modal": "Close",
    "register.understand": "I Understand",
    "register.security_info": "Your information is protected with 256-bit SSL encryption.",
    "register.continue_button": "CONTINUE TO PAYMENT",
    "register.registering": "Registering...",
    "register.existing_user": "Already have an account?",
    "register.login_link": "Log In",
    "register.summary": "Your Booking Summary",
    "register.pickup_label": "Pickup",
    "register.dropoff_label": "Return",
    "register.total_estimate": "Estimated Total",
    "register.safe_payment": "Secure Payment",
    "register.support_24": "24/7 Support",
    "register.error_terms": "You must accept the terms and conditions",
    "register.error_privacy": "You must accept the privacy policy",
    "register.error_creation": "Error creating account. Please try again.",
    "register.error_submit": "Registration error. Please try again.",
    // Payment Page
    "payment.step": "Step 4 of 4: Payment",
    "payment.final": "Final Step",
    "payment.title": "Secure Payment",
    "payment.subtitle": "Complete your booking securely. Your connection is encrypted.",
    "payment.method": "Payment Method",
    "payment.method_card": "Card",
    "payment.method_paypal": "PayPal",
    "payment.method_later": "Pay Later",
    "payment.billing": "Billing Address",
    "payment.cardholder": "Name on card",
    "payment.cardholder_placeholder": "e.g. John Smith",
    "payment.cardnumber": "Card number",
    "payment.cardnumber_placeholder": "0000 0000 0000 0000",
    "payment.expiry": "Expiration date",
    "payment.expiry_placeholder": "MM / YY",
    "payment.cvv": "CVV",
    "payment.cvv_placeholder": "123",
    "payment.same_address": "Same address as driver license",
    "payment.promo_code": "Do you have a promo code?",
    "payment.promo_input": "Enter code",
    "payment.apply": "Apply",
    "payment.summary": "Order Summary",
    "payment.rental": "Rental ({days} days)",
    "payment.insurance": "Insurance",
    "payment.extras": "Extras",
    "payment.taxes": "Taxes (15%)",
    "payment.discount": "Discount",
    "payment.total": "Total:",
    "payment.pickup": "Pickup:",
    "payment.dropoff": "Return:",
    "payment.duration": "Duration:",
    "payment.days": "days",
    "payment.button": "CONFIRM PAYMENT",
    "payment.processing": "Processing...",
    "payment.processing_text": "Processing your booking...",
    "payment.success": "Booking completed successfully! Redirecting...",
    "payment.invalid_promo": "Invalid promo code",
    "payment.error_fields": "Please complete all card fields",
    "payment.error_card": "Complete the card details",
    "payment.error_process": "Error processing payment. Please try again.",
    "payment.error_reservation": "Error processing reservation",
    "payment.secure_badge": "100% secure payment with SSL encryption",
    "payment.cvv_tooltip": "3 digits on the back of the card",
    // Contact Page
    "contact.title": "Contact Us",
    "contact.subtitle": "We are here to help you. Send us your message",
    "contact.phone": "Phone",
    "contact.location": "Location",
    "contact.hours": "Hours",
    "contact.form_title": "Contact Form",
    "contact.name_label": "Name",
    "contact.name_placeholder": "Your name",
    "contact.email_label": "Email",
    "contact.email_placeholder": "your@email.com",
    "contact.phone_label": "Phone (Optional)",
    "contact.phone_placeholder": "+593 9 XXXX XXXX",
    "contact.subject_label": "Subject",
    "contact.subject_placeholder": "Select a subject",
    "contact.subject_general": "General Inquiry",
    "contact.subject_booking": "Booking Issues",
    "contact.subject_support": "Technical Support",
    "contact.subject_suggestions": "Suggestions",
    "contact.subject_complaint": "Complaint",
    "contact.subject_partnership": "Business Partnership",
    "contact.message_label": "Message",
    "contact.message_placeholder": "Tell us how we can help you",
    "contact.privacy_accept": "I have read and accept the",
    "contact.privacy_policy": "privacy policy",
    "contact.submit_button": "Send Message",
    "contact.sending": "Sending...",
    "contact.success_message": "Message sent successfully! We will get in touch soon.",
    "contact.error_default": "Error sending message. Please try again.",
    // About Page (Nosotros)
    "about.hero_badge": "About Us",
    "about.hero_title_1": "More than a rental,",
    "about.hero_title_2": "your travel companion",
    "about.hero_description": "Learn the story behind Quitus Rent a Car and our unwavering commitment to your safety and comfort on every kilometer you travel through Ecuador.",
    "about.story_title": "Our Story",
    "about.story_p1": "Founded in the heart of Quito, Quitus Rent a Car was born from a simple observation: renting a car shouldn't be complicated or stressful.",
    "about.story_p2": "We started with a modest fleet of five vehicles and a clear promise: treat every customer as if they were part of our family. Over the years, we have grown thanks to the trust of thousands of travelers who choose us not only for our modern cars, but for our transparency and human warmth.",
    "about.story_p3": "Today, we are a reference in tourism and corporate mobility in Ecuador, connecting destinations and creating memorable experiences.",
    "about.experience": "Years of experience",
    "about.happy_clients": "Happy clients",
    "about.quote": `"Excellence is not an act, it's a habit."`,
    "about.identity_title": "Our Identity",
    "about.identity_description": "We are an Ecuadorian company dedicated to providing mobility solutions with the highest international quality standards.",
    "about.mission_title": "Mission",
    "about.mission_desc": "Offer freedom of movement with security and confidence, guaranteeing vehicles in optimal conditions and personalized service.",
    "about.vision_title": "Vision",
    "about.vision_desc": "To be the leading car rental company in Ecuador, recognized for our innovation, sustainability and unwavering excellence in service.",
    "about.values_title": "Values",
    "about.values_desc": "Honesty, Punctuality and Safety are the fundamental pillars that drive every member of our team day after day.",
    "about.team_subtitle": "The Team",
    "about.team_title": "Meet those who make your trip possible",
    "about.team_view_all": "See entire team",
    "about.testimonials_title": "What our customers say",
    "about.testimonials_subtitle": "Trust is built with real experiences.",
    "about.testimonial_1": '"The rental process was incredibly fast and the car was impeccable. I will definitely use them on my next trip to Quito."',
    "about.testimonial_1_author": "Roberto Gómez",
    "about.testimonial_1_type": "National Tourist",
    "about.testimonial_2": '"Excellent customer service. We had a small tire issue and they helped us immediately. Highly recommended."',
    "about.testimonial_2_author": "Laura Martínez",
    "about.testimonial_2_type": "Business Trip",
    "about.testimonial_3": `"Transparent prices with no hidden surprises. I really liked Javier's personalized attention when delivering the car."`,
    "about.testimonial_3_author": "David Smith",
    "about.testimonial_3_type": "International Tourist",
    "about.cta_title": "Ready to start your adventure?",
    "about.cta_description": "Explore our fleet of modern vehicles and find the perfect companion for your next trip through Ecuador.",
    "about.cta_button_fleet": "View Fleet",
    "about.cta_button_contact": "Contact Us",
    "about.copyright": "© 2026 Quitus Rent a Car. All rights reserved.",
    // WhatsApp Widget
    "whatsapp.title": "Contact via WhatsApp",
    "whatsapp.message": "Enter your information to start a conversation with us",
    "whatsapp.name_label": "Full Name",
    "whatsapp.name_placeholder": "Your name",
    "whatsapp.email_label": "Email Address",
    "whatsapp.email_placeholder": "your@email.com",
    "whatsapp.country": "Country",
    "whatsapp.north_america": "North America",
    "whatsapp.central_america": "Central America",
    "whatsapp.south_america": "South America",
    "whatsapp.europe": "Europe",
    "whatsapp.phone_label": "WhatsApp Number",
    "whatsapp.phone_placeholder": "995381805",
    "whatsapp.phone_hint": "Example: 995381805 (without leading 0 or spaces)",
    "whatsapp.send_button": "Send to WhatsApp",
    "whatsapp.sending": "Sending...",
    "whatsapp.close": "Close",
    "whatsapp.error_name_required": "Please enter your name",
    "whatsapp.error_email_required": "Please enter your email address",
    "whatsapp.error_email_invalid": "Please enter a valid email",
    "whatsapp.error_country_required": "Please select your country",
    "whatsapp.error_phone_required": "Please enter your WhatsApp number",
    "whatsapp.error_phone_invalid": "Please enter a valid number (7-15 digits without spaces)",
    "whatsapp.success": "Contact saved successfully. Opening WhatsApp!",
    "whatsapp.error": "Error saving contact. Please try again.",
    // Reservations/Admin Page
    "admin.reservations.title": "Manage Reservations",
    "admin.reservations.back": "Back to Dashboard",
    "admin.reservations.filters": "Filters",
    "admin.reservations.status": "Status",
    "admin.reservations.all": "All",
    "admin.reservations.pending": "Pending",
    "admin.reservations.confirmed": "Confirmed",
    "admin.reservations.completed": "Completed",
    "admin.reservations.cancelled": "Cancelled",
    "admin.reservations.search": "Search by user or number",
    "admin.reservations.from": "From",
    "admin.reservations.to": "To",
    "admin.reservations.number": "Reservation #",
    "admin.reservations.user": "User",
    "admin.reservations.vehicle": "Vehicle",
    "admin.reservations.dates": "Dates",
    "admin.reservations.total": "Total",
    "admin.reservations.state": "Status",
    "admin.reservations.actions": "Actions",
    "admin.reservations.edit": "Edit",
    "admin.reservations.delete": "Delete",
    "admin.reservations.none": "No reservations",
    "admin.reservations.confirm_delete": "Are you sure you want to delete this reservation?",
    "admin.reservations.deleted": "Reservation deleted",
    "admin.reservations.summary": "Order Summary",
    "admin.reservations.pickup": "Pickup:",
    "admin.reservations.dropoff": "Return:",
    "admin.reservations.duration": "Duration:",
    // Login & Register (General)
    "auth.login": "Login",
    "auth.register": "Register",
    "auth.email": "Email",
    "auth.password": "Password",
    "auth.confirm_password": "Confirm Password",
    "auth.forgot_password": "Forgot your password?",
    "auth.no_account": "Don't have an account?",
    "auth.have_account": "Already have an account?",
    "auth.login_success": "Logged in successfully",
    "auth.register_success": "Registration successful",
    "auth.login_error": "Login error",
    "auth.register_error": "Registration error",
    // Pagination & Common
    "common.previous": "Previous",
    "common.next": "Next",
    "common.loading": "Loading...",
    "common.error": "Error",
    "common.success": "Success",
    "common.cancel": "Cancel",
    "common.save": "Save",
    "common.delete": "Delete",
    "common.edit": "Edit",
    "common.back": "Back",
    // Form Validation Messages
    "validation.value_required": "This field is required",
    "validation.value_invalid": "This value is not valid",
    "validation.email_invalid": "Please enter a valid email address",
    "validation.phone_invalid": "Please enter a valid phone number",
    "validation.min_length": "Must be at least {count} characters",
    "validation.max_length": "Cannot exceed {count} characters",
    "validation.number_required": "This field requires a number",
    "validation.date_required": "Please select a date",
    "validation.time_required": "Please select a time"
  }
};
const dynamicTranslations = {
  es: {
    // Vehicle Categories / Tipos de Vehículo
    "category.ECONOMICOS": "ECONOMICOS",
    "category.SEDANES": "SEDANES",
    "category.SUV": "SUV",
    "category.LUJO": "LUJO",
    "category.VANS": "VANS",
    "category.PICKUPS": "PICKUPS",
    // Transmission / Transmisión
    "transmission.Automática": "Automático",
    "transmission.Manual": "Manual",
    "transmission.Automatic": "Automático",
    "transmission.Auto": "Automático",
    // Fuel Types / Tipos de Combustible
    "fuel.Gasolina": "Gasolina",
    "fuel.Diésel": "Diésel",
    "fuel.Eléctrico": "Eléctrico",
    "fuel.Híbrido": "Híbrido",
    "fuel.Gasoline": "Gasolina",
    "fuel.Diesel": "Diésel",
    "fuel.Electric": "Eléctrico",
    "fuel.Hybrid": "Híbrido",
    // Features / Características
    "feature.Aire Acondicionado": "Aire Acondicionado",
    "feature.Bluetooth": "Bluetooth",
    "feature.GPS": "GPS",
    "feature.ISOFIX": "ISOFIX",
    "feature.Sunroof": "Techo Panorámico",
    "feature.Control Crucero": "Control Crucero",
    "feature.Espejo Eléctrico": "Espejo Eléctrico",
    "feature.Cierre Centralizado": "Cierre Centralizado",
    "feature.Air Conditioning": "Aire Acondicionado",
    "feature.Cruise Control": "Control Crucero",
    "feature.Electric Mirror": "Espejo Eléctrico",
    "feature.Central Lock": "Cierre Centralizado",
    // Vehicle Status / Estado del Vehículo
    "status.available": "Disponible",
    "status.rented": "En Renta",
    "status.maintenance": "Mantenimiento",
    "status.inactive": "Inactivo",
    // Filter and UI labels
    "label.vehicle_type": "Tipo de Vehículo",
    "label.transmission": "Transmisión",
    "label.features": "Características",
    "label.price_range": "Rango de Precios",
    "label.pickup_dropoff": "Recogida / Devolución",
    "label.dates": "Fechas",
    "label.edit_search": "Editar Búsqueda",
    "label.filters": "Filtros",
    "label.reset_all": "Restablecer todo",
    "label.no_selected": "No seleccionado",
    "label.apply": "Aplicar",
    "label.view_details": "Ver Detalles",
    "label.rent": "Rentar",
    "label.days": "días"
  },
  en: {
    // Vehicle Categories
    "category.ECONOMICOS": "ECONOMY",
    "category.SEDANES": "SEDANS",
    "category.SUV": "SUV",
    "category.LUJO": "LUXURY",
    "category.VANS": "VANS",
    "category.PICKUPS": "PICKUPS",
    // Transmission
    "transmission.Automática": "Automatic",
    "transmission.Manual": "Manual",
    "transmission.Automatic": "Automatic",
    "transmission.Auto": "Automatic",
    // Fuel Types
    "fuel.Gasolina": "Gasoline",
    "fuel.Diésel": "Diesel",
    "fuel.Eléctrico": "Electric",
    "fuel.Híbrido": "Hybrid",
    "fuel.Gasoline": "Gasoline",
    "fuel.Diesel": "Diesel",
    "fuel.Electric": "Electric",
    "fuel.Hybrid": "Hybrid",
    // Features
    "feature.Aire Acondicionado": "Air Conditioning",
    "feature.Bluetooth": "Bluetooth",
    "feature.GPS": "GPS",
    "feature.ISOFIX": "ISOFIX",
    "feature.Sunroof": "Sunroof",
    "feature.Control Crucero": "Cruise Control",
    "feature.Espejo Eléctrico": "Electric Mirror",
    "feature.Cierre Centralizado": "Central Lock",
    "feature.Air Conditioning": "Air Conditioning",
    "feature.Cruise Control": "Cruise Control",
    "feature.Electric Mirror": "Electric Mirror",
    "feature.Central Lock": "Central Lock",
    // Vehicle Status
    "status.available": "Available",
    "status.rented": "Rented",
    "status.maintenance": "Maintenance",
    "status.inactive": "Inactive",
    // Filter and UI labels
    "label.vehicle_type": "Vehicle Type",
    "label.transmission": "Transmission",
    "label.features": "Features",
    "label.price_range": "Price Range",
    "label.pickup_dropoff": "Pickup / Return",
    "label.dates": "Dates",
    "label.edit_search": "Edit Search",
    "label.filters": "Filters",
    "label.reset_all": "Reset all",
    "label.no_selected": "Not selected",
    "label.apply": "Apply",
    "label.view_details": "View Details",
    "label.rent": "Rent",
    "label.days": "days"
  }
};
const useLanguage = () => {
  const setLanguage = (lang) => {
    currentLanguage.value = lang;
  };
  const t = (key) => {
    const lang = currentLanguage.value;
    const translation = translations[lang][key];
    if (translation) {
      return translation;
    }
    const fallback = translations.es[key];
    if (fallback) {
      return fallback;
    }
    return key;
  };
  const translateDynamic = (value, type = "label") => {
    if (!value) return value;
    const lang = currentLanguage.value;
    const key = `${type}.${value}`;
    const translation = dynamicTranslations[lang][key];
    if (translation) {
      return translation;
    }
    const fallback = dynamicTranslations.es[key];
    if (fallback) {
      return fallback;
    }
    return value;
  };
  const translateArray = (items, type = "label") => {
    if (!items || !Array.isArray(items)) return [];
    return items.map((item) => translateDynamic(item, type));
  };
  return {
    currentLanguage: computed(() => currentLanguage.value),
    setLanguage,
    t,
    translateDynamic,
    translateArray,
    translations: computed(() => translations[currentLanguage.value]),
    dynamicTranslations: computed(() => dynamicTranslations[currentLanguage.value])
  };
};
const _sfc_main$5 = /* @__PURE__ */ defineComponent({
  __name: "AppHeader",
  __ssrInlineRender: true,
  setup(__props) {
    const mobileMenuOpen = ref(false);
    const isDark = ref(false);
    const route = useRoute();
    const { currentLanguage: currentLanguage2, t } = useLanguage();
    const isActive = (path) => {
      if (path === "/") {
        return route.path === "/";
      }
      return route.path.startsWith(path);
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<nav${ssrRenderAttrs(mergeProps({ class: "bg-surface-light dark:bg-surface-dark shadow-md sticky top-0 z-50" }, _attrs))}><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="flex justify-between h-20 items-center"><div class="flex-shrink-0 flex items-center">`);
      _push(ssrRenderComponent(_component_NuxtLink, { to: "/" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<img alt="Quitus Rent a Car Logo" class="h-14 w-auto hover:opacity-80 transition"${ssrRenderAttr("src", _imports_0)}${_scopeId}>`);
          } else {
            return [
              createVNode("img", {
                alt: "Quitus Rent a Car Logo",
                class: "h-14 w-auto hover:opacity-80 transition",
                src: _imports_0
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div class="hidden md:flex space-x-6 items-center flex-1 justify-center ml-8">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: [
          "transition",
          isActive("/") ? "text-primary dark:text-blue-300 font-bold" : "text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-blue-300"
        ]
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(t)("nav.inicio"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(t)("nav.inicio")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/nosotros",
        class: [
          "transition",
          isActive("/nosotros") ? "text-primary dark:text-blue-300 font-bold" : "text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-blue-300"
        ]
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(t)("nav.nosotros"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(t)("nav.nosotros")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/vehiculos",
        class: [
          "transition",
          isActive("/vehiculos") ? "text-primary dark:text-blue-300 font-bold" : "text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-blue-300"
        ]
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(t)("nav.vehiculos"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(t)("nav.vehiculos")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/ofertas",
        class: [
          "transition",
          isActive("/ofertas") ? "text-primary dark:text-blue-300 font-bold" : "text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-blue-300"
        ]
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(t)("nav.ofertas"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(t)("nav.ofertas")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/blog",
        class: [
          "transition",
          isActive("/blog") ? "text-primary dark:text-blue-300 font-bold" : "text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-blue-300"
        ]
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(t)("nav.blog"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(t)("nav.blog")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/contacto",
        class: [
          "transition",
          isActive("/contacto") ? "text-primary dark:text-blue-300 font-bold" : "text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-blue-300"
        ]
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(t)("nav.contacto"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(t)("nav.contacto")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div class="hidden md:flex space-x-4 items-center"><div class="flex items-center space-x-2 border-l border-slate-200 dark:border-slate-600 pl-4"><button class="${ssrRenderClass([
        "flex items-center gap-1 font-medium text-sm transition",
        unref(currentLanguage2) === "es" ? "text-slate-700 dark:text-slate-200" : "text-slate-400 hover:text-primary dark:hover:text-white"
      ])}" title="Español"><span class="text-lg">🇪🇸</span> ES </button><span class="text-slate-300">|</span><button class="${ssrRenderClass([
        "flex items-center gap-1 font-medium text-sm transition",
        unref(currentLanguage2) === "en" ? "text-slate-700 dark:text-slate-200" : "text-slate-400 hover:text-primary dark:hover:text-white"
      ])}" title="English"><span class="${ssrRenderClass([{ "grayscale opacity-70": unref(currentLanguage2) !== "en" }, "text-lg"])}">🇺🇸</span> EN </button></div>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/login",
        class: "bg-brand-yellow hover:bg-yellow-300 text-primary px-5 py-2 rounded-full font-bold transition shadow-md hover:shadow-lg flex items-center gap-2 transform hover:-translate-y-0.5"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span class="material-icons text-sm"${_scopeId}>login</span><span class="hidden sm:inline"${_scopeId}>${ssrInterpolate(unref(t)("nav.login"))}</span>`);
          } else {
            return [
              createVNode("span", { class: "material-icons text-sm" }, "login"),
              createVNode("span", { class: "hidden sm:inline" }, toDisplayString(unref(t)("nav.login")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div class="md:hidden flex items-center gap-4"><button class="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-slate-700 transition">`);
      if (!unref(isDark)) {
        _push(`<svg class="w-6 h-6 text-slate-600" fill="currentColor" viewBox="0 0 20 20"><path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z"></path></svg>`);
      } else {
        _push(`<svg class="w-6 h-6 text-slate-300" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1h3a1 1 0 110 2h-3a1 1 0 01-1-1zm0 5a4 4 0 100 8 4 4 0 000-8zm0 2a2 2 0 110 4 2 2 0 010-4zm6-8a1 1 0 100 2h1a1 1 0 000-2h-1zm0 8a1 1 0 100 2h1a1 1 0 100-2h-1zM3 10a1 1 0 100 2h1a1 1 0 100-2H3z" clip-rule="evenodd"></path></svg>`);
      }
      _push(`</button><button class="text-slate-600 dark:text-slate-300 hover:text-primary focus:outline-none"><svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path></svg></button></div></div>`);
      if (unref(mobileMenuOpen)) {
        _push(`<div class="md:hidden pb-4">`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/",
          class: [
            "block px-4 py-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded transition",
            isActive("/") ? "text-primary dark:text-blue-300 font-bold" : "text-slate-600 dark:text-slate-300"
          ],
          onClick: ($event) => mobileMenuOpen.value = false
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(unref(t)("nav.inicio"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(unref(t)("nav.inicio")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/nosotros",
          class: [
            "block px-4 py-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded transition",
            isActive("/nosotros") ? "text-primary dark:text-blue-300 font-bold" : "text-slate-600 dark:text-slate-300"
          ],
          onClick: ($event) => mobileMenuOpen.value = false
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(unref(t)("nav.nosotros"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(unref(t)("nav.nosotros")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/vehiculos",
          class: [
            "block px-4 py-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded transition",
            isActive("/vehiculos") ? "text-primary dark:text-blue-300 font-bold" : "text-slate-600 dark:text-slate-300"
          ],
          onClick: ($event) => mobileMenuOpen.value = false
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(unref(t)("nav.vehiculos"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(unref(t)("nav.vehiculos")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/ofertas",
          class: [
            "block px-4 py-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded transition",
            isActive("/ofertas") ? "text-primary dark:text-blue-300 font-bold" : "text-slate-600 dark:text-slate-300"
          ],
          onClick: ($event) => mobileMenuOpen.value = false
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(unref(t)("nav.ofertas"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(unref(t)("nav.ofertas")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/blog",
          class: [
            "block px-4 py-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded transition",
            isActive("/blog") ? "text-primary dark:text-blue-300 font-bold" : "text-slate-600 dark:text-slate-300"
          ],
          onClick: ($event) => mobileMenuOpen.value = false
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(unref(t)("nav.blog"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(unref(t)("nav.blog")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/contacto",
          class: [
            "block px-4 py-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded transition",
            isActive("/contacto") ? "text-primary dark:text-blue-300 font-bold" : "text-slate-600 dark:text-slate-300"
          ],
          onClick: ($event) => mobileMenuOpen.value = false
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(unref(t)("nav.contacto"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(unref(t)("nav.contacto")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`<div class="border-t border-slate-200 dark:border-slate-600 my-2 pt-2">`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/login",
          class: "block px-4 py-2 bg-brand-yellow text-primary font-bold rounded hover:bg-yellow-300 transition",
          onClick: ($event) => mobileMenuOpen.value = false
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(unref(t)("nav.login"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(unref(t)("nav.login")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></nav>`);
    };
  }
});
const _sfc_setup$5 = _sfc_main$5.setup;
_sfc_main$5.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/AppHeader.vue");
  return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
const defineRouteProvider = (name = "RouteProvider") => defineComponent({
  name,
  props: {
    route: {
      type: Object,
      required: true
    },
    vnode: Object,
    vnodeRef: Object,
    renderKey: String,
    trackRootNodes: Boolean
  },
  setup(props) {
    const previousKey = props.renderKey;
    const previousRoute = props.route;
    const route = {};
    for (const key in props.route) {
      Object.defineProperty(route, key, {
        get: () => previousKey === props.renderKey ? props.route[key] : previousRoute[key],
        enumerable: true
      });
    }
    provide(PageRouteSymbol, shallowReactive(route));
    return () => {
      if (!props.vnode) {
        return props.vnode;
      }
      return h(props.vnode, { ref: props.vnodeRef });
    };
  }
});
const RouteProvider = defineRouteProvider();
const __nuxt_component_1 = defineComponent({
  name: "NuxtPage",
  inheritAttrs: false,
  props: {
    name: {
      type: String
    },
    transition: {
      type: [Boolean, Object],
      default: void 0
    },
    keepalive: {
      type: [Boolean, Object],
      default: void 0
    },
    route: {
      type: Object
    },
    pageKey: {
      type: [Function, String],
      default: null
    }
  },
  setup(props, { attrs, slots, expose }) {
    const nuxtApp = useNuxtApp();
    const pageRef = ref();
    inject(PageRouteSymbol, null);
    expose({ pageRef });
    inject(LayoutMetaSymbol, null);
    nuxtApp.deferHydration();
    return () => {
      return h(RouterView, { name: props.name, route: props.route, ...attrs }, {
        default: (routeProps) => {
          return h(Suspense, { suspensible: true }, {
            default() {
              return h(RouteProvider, {
                vnode: slots.default ? normalizeSlot(slots.default, routeProps) : routeProps.Component,
                route: routeProps.route,
                vnodeRef: pageRef
              });
            }
          });
        }
      });
    };
  }
});
function normalizeSlot(slot, data) {
  const slotContent = slot(data);
  return slotContent.length === 1 ? h(slotContent[0]) : h(Fragment, void 0, slotContent);
}
const _sfc_main$4 = /* @__PURE__ */ defineComponent({
  __name: "AppFooter",
  __ssrInlineRender: true,
  setup(__props) {
    const { currentLanguage: currentLanguage2 } = useLanguage();
    ref("");
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<footer${ssrRenderAttrs(mergeProps({ class: "bg-primary dark:bg-slate-900 text-white mt-20 pt-16 pb-8" }, _attrs))}><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12"><div class="col-span-1 md:col-span-1"><div class="mb-4"><img alt="Quitus Rent a Car Logo" class="h-12 w-auto"${ssrRenderAttr("src", _imports_0)}></div><p class="text-slate-300 text-sm mb-4">${ssrInterpolate(unref(currentLanguage2) === "es" ? "La mejor plataforma para rentar vehículos en Ecuador con seguridad, transparencia y precios competitivos." : "The best platform to rent vehicles in Ecuador with security, transparency and competitive prices.")}</p><div class="flex gap-4 mt-4"><a href="#" class="text-slate-300 hover:text-brand-yellow transition"><svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"></path></svg></a><a href="#" class="text-slate-300 hover:text-brand-yellow transition"><svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2s9 5 20 5a9.5 9.5 0 00-9-5.5c4.75 2.25 7-7 7-7s1.1 5-5 8.5"></path></svg></a><a href="#" class="text-slate-300 hover:text-brand-yellow transition"><svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" fill="none" stroke="currentColor" stroke-width="2"></rect><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" fill="none" stroke="currentColor" stroke-width="2"></path><circle cx="17.5" cy="6.5" r="1.5" fill="currentColor"></circle></svg></a><a href="#" class="text-slate-300 hover:text-brand-yellow transition"><svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V5a2 2 0 00-2-2zM9 17H7v-7h2v7zm-1-8a1 1 0 110-2 1 1 0 010 2zm8 8h-2v-4c0-1-1-2-2-2s-2 1-2 2v4h-2v-7h2v1c1-1 3-1 4 0 1 2 1 4 1 5v2z"></path></svg></a></div></div><div class="col-span-1"><h3 class="text-lg font-bold mb-4 text-brand-yellow">${ssrInterpolate(unref(currentLanguage2) === "es" ? "Enlaces Rápidos" : "Quick Links")}</h3><ul class="space-y-2"><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/vehiculos",
        class: "text-slate-300 hover:text-brand-yellow transition"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(currentLanguage2) === "es" ? "Nuestros Vehículos" : "Our Vehicles")}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(currentLanguage2) === "es" ? "Nuestros Vehículos" : "Our Vehicles"), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/ofertas",
        class: "text-slate-300 hover:text-brand-yellow transition"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(currentLanguage2) === "es" ? "Ofertas Especiales" : "Special Offers")}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(currentLanguage2) === "es" ? "Ofertas Especiales" : "Special Offers"), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/blog",
        class: "text-slate-300 hover:text-brand-yellow transition"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(currentLanguage2) === "es" ? "Blog" : "Blog")}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(currentLanguage2) === "es" ? "Blog" : "Blog"), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/contacto",
        class: "text-slate-300 hover:text-brand-yellow transition"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(currentLanguage2) === "es" ? "Contactanos" : "Contact Us")}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(currentLanguage2) === "es" ? "Contactanos" : "Contact Us"), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/nosotros",
        class: "text-slate-300 hover:text-brand-yellow transition"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(currentLanguage2) === "es" ? "Sobre Nosotros" : "About Us")}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(currentLanguage2) === "es" ? "Sobre Nosotros" : "About Us"), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li></ul></div><div class="col-span-1"><h3 class="text-lg font-bold mb-4 text-brand-yellow">${ssrInterpolate(unref(currentLanguage2) === "es" ? "Soporte" : "Support")}</h3><ul class="space-y-2"><li><a href="#" class="text-slate-300 hover:text-brand-yellow transition">${ssrInterpolate(unref(currentLanguage2) === "es" ? "Preguntas Frecuentes" : "Frequently Asked Questions")}</a></li><li><a href="#" class="text-slate-300 hover:text-brand-yellow transition">${ssrInterpolate(unref(currentLanguage2) === "es" ? "Términos y Condiciones" : "Terms and Conditions")}</a></li><li><a href="#" class="text-slate-300 hover:text-brand-yellow transition">${ssrInterpolate(unref(currentLanguage2) === "es" ? "Política de Privacidad" : "Privacy Policy")}</a></li><li><a href="#" class="text-slate-300 hover:text-brand-yellow transition">${ssrInterpolate(unref(currentLanguage2) === "es" ? "Centro de Ayuda" : "Help Center")}</a></li><li><a href="#" class="text-slate-300 hover:text-brand-yellow transition">${ssrInterpolate(unref(currentLanguage2) === "es" ? "Servicio al Cliente" : "Customer Service")}</a></li></ul></div><div class="col-span-1"><h3 class="text-lg font-bold mb-4 text-brand-yellow">${ssrInterpolate(unref(currentLanguage2) === "es" ? "Contacto" : "Contact")}</h3><div class="space-y-3"><div class="flex items-start gap-2"><svg class="w-5 h-5 text-brand-yellow mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clip-rule="evenodd"></path></svg><p class="text-slate-300 text-sm">${ssrInterpolate(unref(currentLanguage2) === "es" ? "Amazonas N49-179 y Juan Holguín, frente al parque Bicentenario, Quito - Ecuador" : "Amazonas N49-179 and Juan Holguín, across from Bicentennial Park, Quito - Ecuador")}</p></div><div class="flex items-start gap-2"><svg class="w-5 h-5 text-brand-yellow mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773c.55 1.694 2.573 3.851 4.05 5.147l.998-1.293a1 1 0 011.372-.04l3.454 3.454a1 1 0 01-1.414 1.414L9.37 9.957l-.998 1.293a1 1 0 01-1.372.04C5.859 9.928 3.5 7.5 2.89 5.924l1.548-.773a1 1 0 01.06-1.06L4.7 3.836A1 1 0 014.152 3H3a1 1 0 01-1-1z"></path></svg><p class="text-slate-300 text-sm">+593-6041021</p></div><div class="flex items-start gap-2"><svg class="w-5 h-5 text-brand-yellow mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"></path><path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"></path></svg><p class="text-slate-300 text-sm">info@alquilerautosquitoecuador.com</p></div></div></div></div><div class="border-t border-slate-700 pt-8"><div class="flex flex-col md:flex-row justify-between items-center"><p class="text-slate-400 text-sm">${ssrInterpolate(unref(currentLanguage2) === "es" ? "© 2026 Quitus Rent a Car. Todos los derechos reservados." : "© 2026 Quitus Rent a Car. All rights reserved.")}</p><p class="text-slate-400 text-sm mt-4 md:mt-0">${ssrInterpolate(unref(currentLanguage2) === "es" ? "Hecho con ❤️ para un mejor servicio de renta de autos para ti" : "Made with ❤️ for better car rental service for you")}</p></div></div></div></footer>`);
    };
  }
});
const _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/AppFooter.vue");
  return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
let globalToast = null;
const setGlobalToast = (toast) => {
  globalToast = toast;
};
const useToast = () => {
  let toast = null;
  try {
    const instance = getCurrentInstance();
    if (instance) {
      toast = instance.appContext.config.globalProperties.$toast;
    }
  } catch (e) {
  }
  if (!toast && globalToast) {
    toast = globalToast;
  }
  if (!toast) {
    toast = {
      success: (msg) => console.log("Success:", msg),
      error: (msg) => console.log("Error:", msg),
      info: (msg) => console.log("Info:", msg),
      loading: (msg) => console.log("Loading:", msg),
      remove: (id) => {
      }
    };
  }
  return {
    success: (message, duration) => toast.success(message, duration || 3e3),
    error: (message, duration) => toast.error(message, duration || 3e3),
    info: (message, duration) => toast.info(message, duration || 3e3),
    loading: (message) => toast.loading(message),
    remove: (id) => toast.remove(id)
  };
};
const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  __name: "WhatsAppWidget",
  __ssrInlineRender: true,
  setup(__props) {
    const isOpen = ref(false);
    const fullName = ref("");
    const email = ref("");
    const countryCode = ref("+593");
    const phoneNumber = ref("");
    const loading = ref(false);
    const { t } = useLanguage();
    useToast();
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[--><div class="fixed bottom-4 sm:bottom-8 right-4 sm:right-8 z-40"><button class="${ssrRenderClass([
        "relative flex items-center justify-center w-14 sm:w-16 h-14 sm:h-16 rounded-full shadow-lg transition-all duration-300 transform hover:scale-110 hover:shadow-2xl active:scale-95",
        "bg-green-500 hover:bg-green-600 text-white"
      ])}" title="Contactar por WhatsApp"><svg class="w-7 sm:w-8 h-7 sm:h-8" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824zm-3.423-14.416c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm.029 18.88c-1.161 0-2.305-.292-3.318-.844l-3.677.964.984-3.595c-.607-1.052-.927-2.246-.926-3.468.001-3.825 3.113-6.937 6.937-6.937 1.856.001 3.598.723 4.907 2.034 1.31 1.311 2.031 3.054 2.03 4.908-.001 3.825-3.113 6.938-6.937 6.938z"></path></svg><span class="absolute inset-0 rounded-full bg-green-500 animate-pulse opacity-75"></span></button></div>`);
      if (unref(isOpen)) {
        ssrRenderTeleport(_push, (_push2) => {
          _push2(`<div class="fixed inset-0 bg-black bg-opacity-50 z-50 transition-opacity"></div><div class="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 sm:p-0"><div class="bg-white dark:bg-surface-dark rounded-t-2xl sm:rounded-2xl shadow-2xl overflow-hidden transform transition-all duration-300 w-full sm:w-96 max-h-[90vh] overflow-y-auto"><div class="bg-green-500 text-white p-4"><h3 class="font-bold text-lg flex items-center gap-2"><svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371 0-.57 0-.198 0-.52.075-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-4.961 1.513A9.9 9.9 0 003.05 10.68c0 5.468 4.447 9.915 9.916 9.915a9.906 9.906 0 003.594-.658l.342-.11 3.542.929-.929-3.542.11-.342a9.9 9.9 0 00.658-3.594c0-5.468-4.447-9.915-9.915-9.915zm0 18.315c-4.662 0-8.462-3.8-8.462-8.462 0-1.823.573-3.512 1.553-4.9L2.29 2.1l4.572 1.428A8.467 8.467 0 0112.051 2c4.662 0 8.462 3.8 8.462 8.462 0 4.662-3.8 8.462-8.462 8.462z"></path></svg> ${ssrInterpolate(unref(t)("whatsapp.title"))}</h3><button class="absolute top-4 right-4 sm:hidden text-white hover:text-gray-200 transition" title="Cerrar"><svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg></button></div><div class="p-4 sm:p-6 space-y-4"><p class="text-sm text-slate-600 dark:text-slate-400">${ssrInterpolate(unref(t)("whatsapp.message"))}</p><form class="space-y-4"><div><label class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">${ssrInterpolate(unref(t)("whatsapp.name_label"))}</label><input${ssrRenderAttr("value", unref(fullName))} type="text"${ssrRenderAttr("placeholder", unref(t)("whatsapp.name_placeholder"))} class="w-full px-3 sm:px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500 transition text-sm" required></div><div><label class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">${ssrInterpolate(unref(t)("whatsapp.email_label") || "Correo Electrónico")}</label><input${ssrRenderAttr("value", unref(email))} type="email"${ssrRenderAttr("placeholder", unref(t)("whatsapp.email_placeholder") || "tu@email.com")} class="w-full px-3 sm:px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500 transition text-sm" required></div><div><label class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">${ssrInterpolate(unref(t)("whatsapp.phone_label") || "Número de WhatsApp")}</label><div class="flex gap-2 flex-col sm:flex-row"><select class="w-full sm:w-32 px-3 sm:px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500 transition text-sm" required><option value=""${ssrIncludeBooleanAttr(Array.isArray(unref(countryCode)) ? ssrLooseContain(unref(countryCode), "") : ssrLooseEqual(unref(countryCode), "")) ? " selected" : ""}>${ssrInterpolate(unref(t)("whatsapp.country") || "País")}</option><optgroup${ssrRenderAttr("label", unref(t)("whatsapp.north_america") || "América del Norte")}><option value="+1"${ssrIncludeBooleanAttr(Array.isArray(unref(countryCode)) ? ssrLooseContain(unref(countryCode), "+1") : ssrLooseEqual(unref(countryCode), "+1")) ? " selected" : ""}>🇺🇸 USA (+1)</option><option value="+1"${ssrIncludeBooleanAttr(Array.isArray(unref(countryCode)) ? ssrLooseContain(unref(countryCode), "+1") : ssrLooseEqual(unref(countryCode), "+1")) ? " selected" : ""}>🇨🇦 Canadá (+1)</option><option value="+52"${ssrIncludeBooleanAttr(Array.isArray(unref(countryCode)) ? ssrLooseContain(unref(countryCode), "+52") : ssrLooseEqual(unref(countryCode), "+52")) ? " selected" : ""}>🇲🇽 México (+52)</option></optgroup><optgroup${ssrRenderAttr("label", unref(t)("whatsapp.central_america") || "América Central")}><option value="+502"${ssrIncludeBooleanAttr(Array.isArray(unref(countryCode)) ? ssrLooseContain(unref(countryCode), "+502") : ssrLooseEqual(unref(countryCode), "+502")) ? " selected" : ""}>🇬🇹 Guatemala (+502)</option><option value="+503"${ssrIncludeBooleanAttr(Array.isArray(unref(countryCode)) ? ssrLooseContain(unref(countryCode), "+503") : ssrLooseEqual(unref(countryCode), "+503")) ? " selected" : ""}>🇸🇻 El Salvador (+503)</option><option value="+504"${ssrIncludeBooleanAttr(Array.isArray(unref(countryCode)) ? ssrLooseContain(unref(countryCode), "+504") : ssrLooseEqual(unref(countryCode), "+504")) ? " selected" : ""}>🇭🇳 Honduras (+504)</option><option value="+505"${ssrIncludeBooleanAttr(Array.isArray(unref(countryCode)) ? ssrLooseContain(unref(countryCode), "+505") : ssrLooseEqual(unref(countryCode), "+505")) ? " selected" : ""}>🇳🇮 Nicaragua (+505)</option><option value="+506"${ssrIncludeBooleanAttr(Array.isArray(unref(countryCode)) ? ssrLooseContain(unref(countryCode), "+506") : ssrLooseEqual(unref(countryCode), "+506")) ? " selected" : ""}>🇨🇷 Costa Rica (+506)</option><option value="+507"${ssrIncludeBooleanAttr(Array.isArray(unref(countryCode)) ? ssrLooseContain(unref(countryCode), "+507") : ssrLooseEqual(unref(countryCode), "+507")) ? " selected" : ""}>🇵🇦 Panamá (+507)</option></optgroup><optgroup${ssrRenderAttr("label", unref(t)("whatsapp.south_america") || "América del Sur")}><option value="+57"${ssrIncludeBooleanAttr(Array.isArray(unref(countryCode)) ? ssrLooseContain(unref(countryCode), "+57") : ssrLooseEqual(unref(countryCode), "+57")) ? " selected" : ""}>🇨🇴 Colombia (+57)</option><option value="+58"${ssrIncludeBooleanAttr(Array.isArray(unref(countryCode)) ? ssrLooseContain(unref(countryCode), "+58") : ssrLooseEqual(unref(countryCode), "+58")) ? " selected" : ""}>🇻🇪 Venezuela (+58)</option><option value="+593"${ssrIncludeBooleanAttr(Array.isArray(unref(countryCode)) ? ssrLooseContain(unref(countryCode), "+593") : ssrLooseEqual(unref(countryCode), "+593")) ? " selected" : ""}>🇪🇨 Ecuador (+593)</option><option value="+51"${ssrIncludeBooleanAttr(Array.isArray(unref(countryCode)) ? ssrLooseContain(unref(countryCode), "+51") : ssrLooseEqual(unref(countryCode), "+51")) ? " selected" : ""}>🇵🇪 Perú (+51)</option><option value="+56"${ssrIncludeBooleanAttr(Array.isArray(unref(countryCode)) ? ssrLooseContain(unref(countryCode), "+56") : ssrLooseEqual(unref(countryCode), "+56")) ? " selected" : ""}>🇨🇱 Chile (+56)</option><option value="+55"${ssrIncludeBooleanAttr(Array.isArray(unref(countryCode)) ? ssrLooseContain(unref(countryCode), "+55") : ssrLooseEqual(unref(countryCode), "+55")) ? " selected" : ""}>🇧🇷 Brasil (+55)</option><option value="+54"${ssrIncludeBooleanAttr(Array.isArray(unref(countryCode)) ? ssrLooseContain(unref(countryCode), "+54") : ssrLooseEqual(unref(countryCode), "+54")) ? " selected" : ""}>🇦🇷 Argentina (+54)</option><option value="+595"${ssrIncludeBooleanAttr(Array.isArray(unref(countryCode)) ? ssrLooseContain(unref(countryCode), "+595") : ssrLooseEqual(unref(countryCode), "+595")) ? " selected" : ""}>🇵🇾 Paraguay (+595)</option><option value="+598"${ssrIncludeBooleanAttr(Array.isArray(unref(countryCode)) ? ssrLooseContain(unref(countryCode), "+598") : ssrLooseEqual(unref(countryCode), "+598")) ? " selected" : ""}>🇺🇾 Uruguay (+598)</option><option value="+591"${ssrIncludeBooleanAttr(Array.isArray(unref(countryCode)) ? ssrLooseContain(unref(countryCode), "+591") : ssrLooseEqual(unref(countryCode), "+591")) ? " selected" : ""}>🇧🇴 Bolivia (+591)</option></optgroup><optgroup${ssrRenderAttr("label", unref(t)("whatsapp.europe") || "Europa")}><option value="+34"${ssrIncludeBooleanAttr(Array.isArray(unref(countryCode)) ? ssrLooseContain(unref(countryCode), "+34") : ssrLooseEqual(unref(countryCode), "+34")) ? " selected" : ""}>🇪🇸 España (+34)</option><option value="+33"${ssrIncludeBooleanAttr(Array.isArray(unref(countryCode)) ? ssrLooseContain(unref(countryCode), "+33") : ssrLooseEqual(unref(countryCode), "+33")) ? " selected" : ""}>🇫🇷 Francia (+33)</option><option value="+49"${ssrIncludeBooleanAttr(Array.isArray(unref(countryCode)) ? ssrLooseContain(unref(countryCode), "+49") : ssrLooseEqual(unref(countryCode), "+49")) ? " selected" : ""}>🇩🇪 Alemania (+49)</option><option value="+44"${ssrIncludeBooleanAttr(Array.isArray(unref(countryCode)) ? ssrLooseContain(unref(countryCode), "+44") : ssrLooseEqual(unref(countryCode), "+44")) ? " selected" : ""}>🇬🇧 Reino Unido (+44)</option><option value="+39"${ssrIncludeBooleanAttr(Array.isArray(unref(countryCode)) ? ssrLooseContain(unref(countryCode), "+39") : ssrLooseEqual(unref(countryCode), "+39")) ? " selected" : ""}>🇮🇹 Italia (+39)</option><option value="+31"${ssrIncludeBooleanAttr(Array.isArray(unref(countryCode)) ? ssrLooseContain(unref(countryCode), "+31") : ssrLooseEqual(unref(countryCode), "+31")) ? " selected" : ""}>🇳🇱 Países Bajos (+31)</option><option value="+32"${ssrIncludeBooleanAttr(Array.isArray(unref(countryCode)) ? ssrLooseContain(unref(countryCode), "+32") : ssrLooseEqual(unref(countryCode), "+32")) ? " selected" : ""}>🇧🇪 Bélgica (+32)</option><option value="+41"${ssrIncludeBooleanAttr(Array.isArray(unref(countryCode)) ? ssrLooseContain(unref(countryCode), "+41") : ssrLooseEqual(unref(countryCode), "+41")) ? " selected" : ""}>🇨🇭 Suiza (+41)</option><option value="+43"${ssrIncludeBooleanAttr(Array.isArray(unref(countryCode)) ? ssrLooseContain(unref(countryCode), "+43") : ssrLooseEqual(unref(countryCode), "+43")) ? " selected" : ""}>🇦🇹 Austria (+43)</option><option value="+46"${ssrIncludeBooleanAttr(Array.isArray(unref(countryCode)) ? ssrLooseContain(unref(countryCode), "+46") : ssrLooseEqual(unref(countryCode), "+46")) ? " selected" : ""}>🇸🇪 Suecia (+46)</option><option value="+47"${ssrIncludeBooleanAttr(Array.isArray(unref(countryCode)) ? ssrLooseContain(unref(countryCode), "+47") : ssrLooseEqual(unref(countryCode), "+47")) ? " selected" : ""}>🇳🇴 Noruega (+47)</option><option value="+45"${ssrIncludeBooleanAttr(Array.isArray(unref(countryCode)) ? ssrLooseContain(unref(countryCode), "+45") : ssrLooseEqual(unref(countryCode), "+45")) ? " selected" : ""}>🇩🇰 Dinamarca (+45)</option><option value="+48"${ssrIncludeBooleanAttr(Array.isArray(unref(countryCode)) ? ssrLooseContain(unref(countryCode), "+48") : ssrLooseEqual(unref(countryCode), "+48")) ? " selected" : ""}>🇵🇱 Polonia (+48)</option><option value="+36"${ssrIncludeBooleanAttr(Array.isArray(unref(countryCode)) ? ssrLooseContain(unref(countryCode), "+36") : ssrLooseEqual(unref(countryCode), "+36")) ? " selected" : ""}>🇭🇺 Hungría (+36)</option><option value="+40"${ssrIncludeBooleanAttr(Array.isArray(unref(countryCode)) ? ssrLooseContain(unref(countryCode), "+40") : ssrLooseEqual(unref(countryCode), "+40")) ? " selected" : ""}>🇷🇴 Rumania (+40)</option><option value="+353"${ssrIncludeBooleanAttr(Array.isArray(unref(countryCode)) ? ssrLooseContain(unref(countryCode), "+353") : ssrLooseEqual(unref(countryCode), "+353")) ? " selected" : ""}>🇮🇪 Irlanda (+353)</option><option value="+30"${ssrIncludeBooleanAttr(Array.isArray(unref(countryCode)) ? ssrLooseContain(unref(countryCode), "+30") : ssrLooseEqual(unref(countryCode), "+30")) ? " selected" : ""}>🇬🇷 Grecia (+30)</option><option value="+420"${ssrIncludeBooleanAttr(Array.isArray(unref(countryCode)) ? ssrLooseContain(unref(countryCode), "+420") : ssrLooseEqual(unref(countryCode), "+420")) ? " selected" : ""}>🇨🇿 República Checa (+420)</option><option value="+421"${ssrIncludeBooleanAttr(Array.isArray(unref(countryCode)) ? ssrLooseContain(unref(countryCode), "+421") : ssrLooseEqual(unref(countryCode), "+421")) ? " selected" : ""}>🇸🇰 Eslovaquia (+421)</option><option value="+385"${ssrIncludeBooleanAttr(Array.isArray(unref(countryCode)) ? ssrLooseContain(unref(countryCode), "+385") : ssrLooseEqual(unref(countryCode), "+385")) ? " selected" : ""}>🇭🇷 Croacia (+385)</option></optgroup></select><input${ssrRenderAttr("value", unref(phoneNumber))} type="tel"${ssrRenderAttr("placeholder", unref(t)("whatsapp.phone_placeholder") || "996349123")} class="w-full sm:flex-1 px-3 sm:px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500 transition text-sm" required></div><p class="text-xs text-slate-500 dark:text-slate-400 mt-1">${ssrInterpolate(unref(t)("whatsapp.phone_hint") || "Ejemplo: 996349123 (sin 0 inicial ni espacios)")}</p></div><button type="submit"${ssrIncludeBooleanAttr(unref(loading) || !unref(fullName).trim() || !unref(email).trim() || !unref(countryCode) || !unref(phoneNumber).trim()) ? " disabled" : ""} class="w-full bg-green-500 hover:bg-green-600 disabled:bg-gray-400 text-white font-bold py-2 sm:py-3 rounded-lg transition flex items-center justify-center gap-2 text-sm sm:text-base">`);
          if (unref(loading)) {
            _push2(`<span class="animate-spin">⟳</span>`);
          } else {
            _push2(`<!---->`);
          }
          _push2(` ${ssrInterpolate(unref(loading) ? unref(t)("whatsapp.sending") : unref(t)("whatsapp.send_button"))}</button></form><button class="hidden sm:block w-full text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white font-medium py-2 transition">${ssrInterpolate(unref(t)("whatsapp.close"))}</button></div></div></div>`);
        }, "body", false, _parent);
      } else {
        _push(`<!---->`);
      }
      _push(`<!--]-->`);
    };
  }
});
const _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/WhatsAppWidget.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "app",
  __ssrInlineRender: true,
  setup(__props) {
    const toasts = ref([]);
    const addToast = (message, type = "info", duration = 3e3) => {
      const id = Date.now();
      const toast = { id, message, type };
      toasts.value.push(toast);
      if (duration > 0 && type !== "loading") {
        setTimeout(() => {
          toasts.value = toasts.value.filter((t) => t.id !== id);
        }, duration);
      }
      return id;
    };
    const toastObj = {
      success: (msg, duration) => addToast(msg, "success", duration),
      error: (msg, duration) => addToast(msg, "error", duration),
      info: (msg, duration) => addToast(msg, "info", duration),
      loading: (msg) => addToast(msg, "loading", 0),
      remove: (id) => {
        toasts.value = toasts.value.filter((t) => t.id !== id);
      }
    };
    setGlobalToast(toastObj);
    const jsonLd = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebSite",
          "@id": "https://www.alquilerautosquitoecuador.com/#website",
          url: "https://www.alquilerautosquitoecuador.com/",
          name: "Quitus Rent A Car",
          description: "Alquiler Autos Quito Ecuador",
          potentialAction: [
            {
              "@type": "SearchAction",
              target: "https://www.alquilerautosquitoecuador.com/?s={search_term_string}",
              "query-input": "required name=search_term_string"
            }
          ],
          inLanguage: "es"
        },
        {
          "@type": "LocalBusiness",
          "@id": "https://www.alquilerautosquitoecuador.com/#business",
          name: "Quitus Rent A Car",
          description: "Servicio de alquiler y renta de autos en Quito, Ecuador",
          url: "https://www.alquilerautosquitoecuador.com/",
          telephone: ["0995367987", "026010234"],
          address: {
            "@type": "PostalAddress",
            addressLocality: "Quito",
            addressRegion: "Pichincha",
            addressCountry: "EC"
          },
          priceRange: "$$",
          servesCuisine: "Car Rental"
        },
        {
          "@type": "ImageObject",
          "@id": "https://www.alquilerautosquitoecuador.com/#primaryimage",
          inLanguage: "es",
          url: "https://www.alquilerautosquitoecuador.com/wp-content/uploads/2023/06/scross_suzuki_2023_quitus.png",
          contentUrl: "https://www.alquilerautosquitoecuador.com/wp-content/uploads/2023/06/scross_suzuki_2023_quitus.png",
          width: 1200,
          height: 1200
        },
        {
          "@type": "WebPage",
          "@id": "https://www.alquilerautosquitoecuador.com/#webpage",
          url: "https://www.alquilerautosquitoecuador.com/",
          name: "Quitus Rent A Car - Alquiler de Autos en Quito",
          isPartOf: {
            "@id": "https://www.alquilerautosquitoecuador.com/#website"
          },
          primaryImageOfPage: {
            "@id": "https://www.alquilerautosquitoecuador.com/#primaryimage"
          },
          datePublished: "2023-01-26T19:09:28+00:00",
          dateModified: (/* @__PURE__ */ new Date()).toISOString(),
          description: "Quitus Rent a Car le ofrece el mejor servicio de alquiler y renta de autos en Quito. Excelentes precios y entrega donde requiera. Aceptamos todas las tarjetas de crédito. Servicio puerta a puerta, rastreo satelital, reserva en línea y más. Teléfonos: 0995367987 / 026010234.",
          breadcrumb: {
            "@id": "https://www.alquilerautosquitoecuador.com/#breadcrumb"
          },
          inLanguage: "es"
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://www.alquilerautosquitoecuador.com/#breadcrumb",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home"
            }
          ]
        }
      ]
    };
    useHead({
      script: [
        {
          type: "application/ld+json",
          innerHTML: JSON.stringify(jsonLd)
        }
      ]
    });
    useHead({
      htmlAttrs: {
        lang: "es"
      },
      title: "Quitus Rent A Car - Alquiler de Autos en Quito",
      meta: [
        {
          name: "description",
          content: "Quitus Rent a Car le ofrece el mejor servicio de alquiler y renta de autos en Quito. Excelentes precios y entrega donde requiera. Aceptamos todas las tarjetas de crédito. Servicio puerta a puerta, rastreo satelital, reserva en línea y más. Teléfonos: 0995367987 / 026010234."
        },
        {
          property: "og:locale",
          content: "es_ES"
        },
        {
          property: "og:type",
          content: "website"
        },
        {
          property: "og:title",
          content: "Quitus Rent A Car - Alquiler de Autos en Quito"
        },
        {
          property: "og:description",
          content: "Quitus Rent a Car le ofrece el mejor servicio de alquiler y renta de autos en Quito. Excelentes precios y entrega donde requiera. Aceptamos todas las tarjetas de crédito. Servicio puerta a puerta, rastreo satelital, reserva en línea y más. Teléfonos: 0995367987 / 026010234."
        },
        {
          property: "og:url",
          content: "https://www.alquilerautosquitoecuador.com/"
        },
        {
          property: "og:site_name",
          content: "Quitus Rent A Car"
        },
        {
          property: "og:image",
          content: "https://www.alquilerautosquitoecuador.com/wp-content/uploads/2023/06/scross_suzuki_2023_quitus.png"
        },
        {
          name: "twitter:card",
          content: "summary_large_image"
        },
        {
          name: "twitter:label1",
          content: "Alquiler de Autos"
        },
        {
          name: "twitter:data1",
          content: "Quito, Ecuador"
        },
        {
          name: "keywords",
          content: "alquiler autos Quito, renta de carros Ecuador, alquiler vehiculos, renta carros Quito, autos en alquiler"
        }
      ],
      link: [
        {
          rel: "canonical",
          href: "https://www.alquilerautosquitoecuador.com/"
        }
      ]
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AppHeader = _sfc_main$5;
      const _component_NuxtPage = __nuxt_component_1;
      const _component_AppFooter = _sfc_main$4;
      const _component_WhatsAppWidget = _sfc_main$3;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen flex flex-col bg-background-light dark:bg-background-dark transition-colors duration-300" }, _attrs))} data-v-c85752f2>`);
      _push(ssrRenderComponent(_component_AppHeader, null, null, _parent));
      _push(`<main class="flex-grow flex flex-col" data-v-c85752f2>`);
      _push(ssrRenderComponent(_component_NuxtPage, null, null, _parent));
      _push(`</main>`);
      _push(ssrRenderComponent(_component_AppFooter, null, null, _parent));
      _push(ssrRenderComponent(_component_WhatsAppWidget, null, null, _parent));
      _push(`<div class="fixed top-4 right-4 z-50 space-y-2" data-v-c85752f2><div${ssrRenderAttrs({ name: "toast" })} data-v-c85752f2>`);
      ssrRenderList(toasts.value, (toast) => {
        _push(`<div class="${ssrRenderClass([{
          "bg-green-500 text-white": toast.type === "success",
          "bg-red-500 text-white": toast.type === "error",
          "bg-blue-500 text-white": toast.type === "info",
          "bg-gray-800 text-white": toast.type === "loading"
        }, "px-4 py-3 rounded-lg shadow-lg max-w-sm animate-slideIn"])}" data-v-c85752f2>${ssrInterpolate(toast.message)}</div>`);
      });
      _push(`</div></div></div>`);
    };
  }
});
const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("app.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const AppComponent = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["__scopeId", "data-v-c85752f2"]]);
const _sfc_main$1 = {
  __name: "nuxt-error-page",
  __ssrInlineRender: true,
  props: {
    error: Object
  },
  setup(__props) {
    const props = __props;
    const _error = props.error;
    const status = Number(_error.statusCode || 500);
    const is404 = status === 404;
    const statusText = _error.statusMessage ?? (is404 ? "Page Not Found" : "Internal Server Error");
    const description = _error.message || _error.toString();
    const stack = void 0;
    const _Error404 = defineAsyncComponent(() => import("./_nuxt/error-404-CHUJs49f.js"));
    const _Error = defineAsyncComponent(() => import("./_nuxt/error-500-16vjl6dn.js"));
    const ErrorTemplate = is404 ? _Error404 : _Error;
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(unref(ErrorTemplate), mergeProps({ status: unref(status), statusText: unref(statusText), statusCode: unref(status), statusMessage: unref(statusText), description: unref(description), stack: unref(stack) }, _attrs), null, _parent));
    };
  }
};
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("node_modules/nuxt/dist/app/components/nuxt-error-page.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const _sfc_main = {
  __name: "nuxt-root",
  __ssrInlineRender: true,
  setup(__props) {
    const IslandRenderer = () => null;
    const nuxtApp = useNuxtApp();
    nuxtApp.deferHydration();
    nuxtApp.ssrContext.url;
    const SingleRenderer = false;
    provide(PageRouteSymbol, useRoute());
    nuxtApp.hooks.callHookWith((hooks) => hooks.map((hook) => hook()), "vue:setup");
    const error = /* @__PURE__ */ useError();
    const abortRender = error.value && !nuxtApp.ssrContext.error;
    onErrorCaptured((err, target, info) => {
      nuxtApp.hooks.callHook("vue:error", err, target, info).catch((hookError) => console.error("[nuxt] Error in `vue:error` hook", hookError));
      {
        const p = nuxtApp.runWithContext(() => showError(err));
        onServerPrefetch(() => p);
        return false;
      }
    });
    const islandContext = nuxtApp.ssrContext.islandContext;
    return (_ctx, _push, _parent, _attrs) => {
      ssrRenderSuspense(_push, {
        default: () => {
          if (unref(abortRender)) {
            _push(`<div></div>`);
          } else if (unref(error)) {
            _push(ssrRenderComponent(unref(_sfc_main$1), { error: unref(error) }, null, _parent));
          } else if (unref(islandContext)) {
            _push(ssrRenderComponent(unref(IslandRenderer), { context: unref(islandContext) }, null, _parent));
          } else if (unref(SingleRenderer)) {
            ssrRenderVNode(_push, createVNode(resolveDynamicComponent(unref(SingleRenderer)), null, null), _parent);
          } else {
            _push(ssrRenderComponent(unref(AppComponent), null, null, _parent));
          }
        },
        _: 1
      });
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("node_modules/nuxt/dist/app/components/nuxt-root.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
let entry;
{
  entry = async function createNuxtAppServer(ssrContext) {
    const vueApp = createApp(_sfc_main);
    const nuxt = createNuxtApp({ vueApp, ssrContext });
    try {
      await applyPlugins(nuxt, plugins);
      await nuxt.hooks.callHook("app:created", vueApp);
    } catch (error) {
      await nuxt.hooks.callHook("app:error", error);
      nuxt.payload.error ||= createError(error);
    }
    if (ssrContext && (ssrContext["~renderResponse"] || ssrContext._renderResponse)) {
      throw new Error("skipping render");
    }
    return vueApp;
  };
}
const entry_default = ((ssrContext) => entry(ssrContext));
export {
  _export_sfc as _,
  __nuxt_component_0 as a,
  useLanguage as b,
  useRuntimeConfig as c,
  useToast as d,
  entry_default as default,
  useRouter as e,
  useRoute as f,
  defineNuxtRouteMiddleware as g,
  useHead as u
};
//# sourceMappingURL=server.mjs.map
