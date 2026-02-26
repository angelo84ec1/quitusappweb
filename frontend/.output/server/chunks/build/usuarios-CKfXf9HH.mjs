import { u as useHead, d as useToast, a as __nuxt_component_0 } from './server.mjs';
import { defineComponent, ref, computed, watch, mergeProps, withCtx, createVNode, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderClass, ssrRenderAttr, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual } from 'vue/server-renderer';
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
  __name: "usuarios",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: "Gesti\xF3n de Usuarios - Admin - Quitus Rent a Car"
    });
    useApi();
    useToast();
    const usuarios = ref([]);
    const searchQuery = ref("");
    const selectedFilter = ref("todos");
    const currentPage = ref(1);
    const itemsPerPage = ref(10);
    const isLoading = ref(false);
    const error = ref("");
    const showDeleteModal = ref(false);
    const usuarioToDelete = ref(null);
    const showCreateAdminModal = ref(false);
    const isSubmittingAdmin = ref(false);
    const createAdminError = ref("");
    const newAdminForm = ref({
      nombre: "",
      apellido: "",
      tipo_documento: "C\xE9dula",
      numero_documento: "",
      email: "",
      password: ""
    });
    const filterCounts = computed(() => ({
      todos: usuarios.value.length,
      verificados: usuarios.value.filter((u) => u.publishedAt && u.es_administrador !== true).length,
      pendientes: usuarios.value.filter((u) => !u.publishedAt).length,
      administradores: usuarios.value.filter((u) => u.es_administrador === true).length
    }));
    const filteredUsers = computed(() => {
      let filtered = usuarios.value;
      if (selectedFilter.value === "verificados") {
        filtered = filtered.filter((u) => u.publishedAt && u.es_administrador !== true);
      } else if (selectedFilter.value === "pendientes") {
        filtered = filtered.filter((u) => !u.publishedAt);
      } else if (selectedFilter.value === "administradores") {
        filtered = filtered.filter((u) => u.es_administrador === true);
      }
      if (searchQuery.value) {
        const query = searchQuery.value.toLowerCase();
        filtered = filtered.filter(
          (u) => {
            var _a, _b, _c, _d;
            return ((_a = u.nombre) == null ? void 0 : _a.toLowerCase().includes(query)) || ((_b = u.apellido) == null ? void 0 : _b.toLowerCase().includes(query)) || ((_c = u.email) == null ? void 0 : _c.toLowerCase().includes(query)) || ((_d = u.telefono) == null ? void 0 : _d.includes(query));
          }
        );
      }
      return filtered;
    });
    const paginatedUsers = computed(() => {
      const start = (currentPage.value - 1) * itemsPerPage.value;
      const end = start + itemsPerPage.value;
      return filteredUsers.value.slice(start, end);
    });
    const totalPages = computed(() => {
      return Math.ceil(filteredUsers.value.length / itemsPerPage.value);
    });
    const getFilterLabel = (filter) => {
      const labels = {
        todos: "Todos los Usuarios",
        verificados: "Clientes Verificados",
        pendientes: "Pendientes de Validaci\xF3n",
        administradores: "Administradores"
      };
      return labels[filter] || filter;
    };
    const formatDate = (date) => {
      if (!date) return "N/A";
      const d = new Date(date);
      const months = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];
      return `${d.getDate()} ${months[d.getMonth()]}, ${d.getFullYear()}`;
    };
    const getStatus = (usuario) => {
      if (usuario.es_administrador === true) return "Administrador";
      if (!usuario.publishedAt) return "Pendiente";
      return "Activo";
    };
    const getStatusClasses = (usuario) => {
      if (usuario.es_administrador === true) {
        return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400 border-blue-200 dark:border-blue-800";
      }
      if (!usuario.publishedAt) {
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800";
      }
      return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 border-green-200 dark:border-green-800";
    };
    watch(selectedFilter, () => {
      currentPage.value = 1;
    });
    watch(searchQuery, () => {
      currentPage.value = 1;
    });
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b;
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen bg-background-light dark:bg-background-dark" }, _attrs))}><header class="sticky top-0 z-50 bg-white dark:bg-surface-dark border-b border-border-light dark:border-slate-800 shadow-sm"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4"><div class="flex items-center justify-between"><div><h1 class="text-3xl font-bold text-secondary dark:text-white">Gesti\xF3n de Usuarios</h1><p class="text-slate-500 dark:text-slate-400 text-sm mt-1">Visualiza y administra los clientes registrados en la plataforma.</p></div><div class="flex gap-3">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/admin",
        class: "flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-surface-dark text-slate-700 dark:text-slate-200 text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span class="material-icons text-[18px]"${_scopeId}>arrow_back</span><span class="hidden sm:inline"${_scopeId}>Volver</span>`);
          } else {
            return [
              createVNode("span", { class: "material-icons text-[18px]" }, "arrow_back"),
              createVNode("span", { class: "hidden sm:inline" }, "Volver")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<button class="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary hover:bg-secondary-light text-white text-sm font-semibold transition-colors"><span class="material-icons text-[18px]">person_add</span><span class="hidden sm:inline">Crear Admin</span></button><button class="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-surface-dark text-slate-700 dark:text-slate-200 text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"><span class="material-icons text-[18px]">download</span><span class="hidden sm:inline">Exportar CSV</span></button></div></div></div></header><main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">`);
      if (unref(isLoading)) {
        _push(`<div class="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 mb-6"><p class="text-blue-700 dark:text-blue-400">Cargando usuarios... ${ssrInterpolate(unref(usuarios).length)} usuarios encontrados</p></div>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(error)) {
        _push(`<div class="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4 mb-6"><p class="text-red-700 dark:text-red-400">${ssrInterpolate(unref(error))}</p></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div class="bg-white dark:bg-surface-dark rounded-lg shadow p-6 border border-border-light dark:border-slate-800 mb-6"><h2 class="text-lg font-bold text-text-main dark:text-white mb-4">Filtros por Grupo</h2><div class="grid grid-cols-1 md:grid-cols-4 gap-4"><!--[-->`);
      ssrRenderList(unref(filterCounts), (count, filter) => {
        _push(`<button class="${ssrRenderClass([
          "rounded-lg border-2 p-4 text-left transition-all",
          unref(selectedFilter) === filter ? "border-secondary bg-secondary/10 dark:bg-secondary/20" : "border-slate-200 dark:border-slate-700 hover:border-secondary/50"
        ])}"><p class="text-sm font-medium text-slate-600 dark:text-slate-400">${ssrInterpolate(getFilterLabel(filter))}</p><p class="text-3xl font-bold text-secondary dark:text-white mt-2">${ssrInterpolate(count)}</p></button>`);
      });
      _push(`<!--]--></div></div><div class="mb-6"><input${ssrRenderAttr("value", unref(searchQuery))} type="text" placeholder="Buscar por nombre, email o tel\xE9fono..." class="w-full rounded-lg border border-border-light dark:border-slate-700 bg-background-light dark:bg-background-dark text-text-main dark:text-white px-4 py-3"></div><div class="bg-white dark:bg-surface-dark rounded-lg shadow border border-border-light dark:border-slate-800 overflow-hidden"><table class="w-full text-left text-sm text-slate-600 dark:text-slate-300"><thead class="bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-semibold uppercase text-xs border-b border-slate-300 dark:border-slate-700"><tr><th class="px-6 py-4">Nombre</th><th class="px-6 py-4">Email</th><th class="px-6 py-4">WhatsApp</th><th class="px-6 py-4">Fecha Registro</th><th class="px-6 py-4">Estado</th><th class="px-6 py-4 text-right">Acciones</th></tr></thead><tbody class="divide-y divide-slate-100 dark:divide-slate-800"><!--[-->`);
      ssrRenderList(unref(paginatedUsers), (usuario) => {
        _push(`<tr class="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"><td class="px-6 py-4"><div class="font-semibold text-slate-900 dark:text-white">${ssrInterpolate(usuario.nombre)} ${ssrInterpolate(usuario.apellido || "")}</div><div class="text-xs text-slate-500 dark:text-slate-400">ID: ${ssrInterpolate(usuario.id)}</div></td><td class="px-6 py-4">${ssrInterpolate(usuario.email)}</td><td class="px-6 py-4">${ssrInterpolate(usuario.telefono || "N/A")}</td><td class="px-6 py-4">${ssrInterpolate(formatDate(usuario.createdAt))}</td><td class="px-6 py-4"><span class="${ssrRenderClass([getStatusClasses(usuario), "inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border"])}">${ssrInterpolate(getStatus(usuario))}</span></td><td class="px-6 py-4 text-right"><button class="inline-flex items-center gap-1 px-3 py-1 rounded-lg text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"><span class="material-icons text-[18px]">delete</span><span class="text-xs">Eliminar</span></button></td></tr>`);
      });
      _push(`<!--]--></tbody></table>`);
      if (unref(filteredUsers).length === 0) {
        _push(`<div class="flex flex-col items-center justify-center py-16 text-center"><span class="material-icons text-8xl text-slate-300 dark:text-slate-600 mb-4">person_off</span><p class="text-slate-600 dark:text-slate-400 text-lg font-medium">No hay usuarios que mostrar</p><p class="text-slate-500 dark:text-slate-500 text-sm mt-2">Intenta cambiar los filtros o la b\xFAsqueda</p></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
      if (unref(filteredUsers).length > 0) {
        _push(`<div class="mt-6 flex items-center justify-between"><p class="text-sm text-slate-600 dark:text-slate-400"> Mostrando <span class="font-semibold">${ssrInterpolate((unref(currentPage) - 1) * unref(itemsPerPage) + 1)}</span> a <span class="font-semibold">${ssrInterpolate(Math.min(unref(currentPage) * unref(itemsPerPage), unref(filteredUsers).length))}</span> de <span class="font-semibold">${ssrInterpolate(unref(filteredUsers).length)}</span> usuarios </p><div class="flex gap-2"><button${ssrIncludeBooleanAttr(unref(currentPage) === 1) ? " disabled" : ""} class="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-50 transition-colors"> Anterior </button><div class="flex gap-1"><!--[-->`);
        ssrRenderList(unref(totalPages), (page) => {
          _push(`<button class="${ssrRenderClass([
            "px-3 py-2 rounded-lg text-sm font-medium transition-colors",
            page === unref(currentPage) ? "bg-secondary text-white" : "border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700"
          ])}">${ssrInterpolate(page)}</button>`);
        });
        _push(`<!--]--></div><button${ssrIncludeBooleanAttr(unref(currentPage) >= unref(totalPages)) ? " disabled" : ""} class="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-50 transition-colors"> Siguiente </button></div></div>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(showDeleteModal)) {
        _push(`<div class="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"><div class="bg-white dark:bg-surface-dark rounded-xl shadow-xl max-w-sm w-full p-6"><h3 class="text-xl font-bold text-slate-900 dark:text-white mb-2">Confirmar eliminaci\xF3n</h3><p class="text-slate-600 dark:text-slate-400 mb-6"> \xBFEst\xE1 seguro de que desea eliminar a <span class="font-semibold">${ssrInterpolate((_a = unref(usuarioToDelete)) == null ? void 0 : _a.nombre)} ${ssrInterpolate((_b = unref(usuarioToDelete)) == null ? void 0 : _b.apellido)}</span>? Esta acci\xF3n no se puede deshacer. </p><div class="flex gap-3 justify-end"><button class="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 font-medium hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"> Cancelar </button><button class="px-4 py-2 rounded-lg bg-red-600 text-white font-medium hover:bg-red-700 transition-colors"> Eliminar </button></div></div></div>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(showCreateAdminModal)) {
        _push(`<div class="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"><div class="bg-white dark:bg-surface-dark rounded-xl shadow-xl max-w-md w-full p-6"><h3 class="text-xl font-bold text-slate-900 dark:text-white mb-4">Crear Administrador</h3><form class="space-y-4"><div><label class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Nombre</label><input${ssrRenderAttr("value", unref(newAdminForm).nombre)} type="text" required class="w-full rounded-lg border border-border-light dark:border-slate-700 bg-background-light dark:bg-background-dark text-text-main dark:text-white px-3 py-2" placeholder="Nombre del administrador"></div><div><label class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Apellido</label><input${ssrRenderAttr("value", unref(newAdminForm).apellido)} type="text" required class="w-full rounded-lg border border-border-light dark:border-slate-700 bg-background-light dark:bg-background-dark text-text-main dark:text-white px-3 py-2" placeholder="Apellido del administrador"></div><div><label class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Tipo de Documento</label><select class="w-full rounded-lg border border-border-light dark:border-slate-700 bg-background-light dark:bg-background-dark text-text-main dark:text-white px-3 py-2"><option value="C\xE9dula"${ssrIncludeBooleanAttr(Array.isArray(unref(newAdminForm).tipo_documento) ? ssrLooseContain(unref(newAdminForm).tipo_documento, "C\xE9dula") : ssrLooseEqual(unref(newAdminForm).tipo_documento, "C\xE9dula")) ? " selected" : ""}>C\xE9dula</option><option value="Pasaporte"${ssrIncludeBooleanAttr(Array.isArray(unref(newAdminForm).tipo_documento) ? ssrLooseContain(unref(newAdminForm).tipo_documento, "Pasaporte") : ssrLooseEqual(unref(newAdminForm).tipo_documento, "Pasaporte")) ? " selected" : ""}>Pasaporte</option><option value="RUC"${ssrIncludeBooleanAttr(Array.isArray(unref(newAdminForm).tipo_documento) ? ssrLooseContain(unref(newAdminForm).tipo_documento, "RUC") : ssrLooseEqual(unref(newAdminForm).tipo_documento, "RUC")) ? " selected" : ""}>RUC</option></select></div><div><label class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">N\xFAmero de Documento</label><input${ssrRenderAttr("value", unref(newAdminForm).numero_documento)} type="text" required class="w-full rounded-lg border border-border-light dark:border-slate-700 bg-background-light dark:bg-background-dark text-text-main dark:text-white px-3 py-2" placeholder="1234567890"></div><div><label class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Email</label><input${ssrRenderAttr("value", unref(newAdminForm).email)} type="email" required class="w-full rounded-lg border border-border-light dark:border-slate-700 bg-background-light dark:bg-background-dark text-text-main dark:text-white px-3 py-2" placeholder="admin@ejemplo.com"></div><div><label class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Contrase\xF1a</label><input${ssrRenderAttr("value", unref(newAdminForm).password)} type="password" required class="w-full rounded-lg border border-border-light dark:border-slate-700 bg-background-light dark:bg-background-dark text-text-main dark:text-white px-3 py-2" placeholder="M\xEDnimo 6 caracteres"></div>`);
        if (unref(createAdminError)) {
          _push(`<div class="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-3"><p class="text-red-700 dark:text-red-400 text-sm">${ssrInterpolate(unref(createAdminError))}</p></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<div class="flex gap-3 justify-end mt-6"><button type="button" class="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 font-medium hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"> Cancelar </button><button type="submit"${ssrIncludeBooleanAttr(unref(isSubmittingAdmin)) ? " disabled" : ""} class="px-4 py-2 rounded-lg bg-secondary text-white font-medium hover:bg-secondary-light transition-colors disabled:opacity-50">${ssrInterpolate(unref(isSubmittingAdmin) ? "Creando..." : "Crear Administrador")}</button></div></form></div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</main></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/usuarios.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=usuarios-CKfXf9HH.mjs.map
