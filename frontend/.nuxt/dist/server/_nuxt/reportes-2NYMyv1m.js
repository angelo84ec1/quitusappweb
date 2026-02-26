import { u as useHead, a as __nuxt_component_0, _ as _export_sfc } from "../server.mjs";
import { defineComponent, ref, computed, mergeProps, withCtx, createTextVNode, unref, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderAttr, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual, ssrRenderList, ssrRenderStyle, ssrRenderClass } from "vue/server-renderer";
import "/root/quitus/frontbackquitus/frontend/node_modules/hookable/dist/index.mjs";
import { u as useApi } from "./useApi-C3_kFRo3.js";
import "/root/quitus/frontbackquitus/frontend/node_modules/ofetch/dist/node.mjs";
import "#internal/nuxt/paths";
import "/root/quitus/frontbackquitus/frontend/node_modules/unctx/dist/index.mjs";
import "/root/quitus/frontbackquitus/frontend/node_modules/h3/dist/index.mjs";
import "vue-router";
import "/root/quitus/frontbackquitus/frontend/node_modules/defu/dist/defu.mjs";
import "/root/quitus/frontbackquitus/frontend/node_modules/ufo/dist/index.mjs";
import "/root/quitus/frontbackquitus/frontend/node_modules/@unhead/vue/dist/index.mjs";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "reportes",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: "Reportes y Análisis - Admin"
    });
    useApi();
    const oneYearAgo = /* @__PURE__ */ new Date();
    oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);
    const dateRange = ref({
      start: oneYearAgo.toISOString().split("T")[0],
      end: (/* @__PURE__ */ new Date()).toISOString().split("T")[0]
    });
    console.log("[REPORTES] Initial date range:", dateRange.value);
    const groupBy = ref("daily");
    const reservas = ref([]);
    const pagos = ref([]);
    const chartData = ref([]);
    const isLoading = ref(true);
    const error = ref("");
    const totalRevenue = computed(() => {
      return filteredReservations.value.reduce((sum, r) => sum + (r.precioTotal || 0), 0);
    });
    const totalReservations = computed(() => filteredReservations.value.length);
    const completedReservations = computed(() => {
      return filteredReservations.value.filter((r) => r.estado === "Completada").length;
    });
    const pendingReservations = computed(() => {
      return filteredReservations.value.filter((r) => r.estado === "Pendiente").length;
    });
    const cancelledReservations = computed(() => {
      return filteredReservations.value.filter((r) => r.estado === "Cancelada").length;
    });
    const averageReservationValue = computed(() => {
      if (totalReservations.value === 0) return 0;
      return totalRevenue.value / totalReservations.value;
    });
    const conversionRate = computed(() => {
      return totalReservations.value > 0 ? 18.5 : 0;
    });
    const maxRevenue = computed(() => {
      if (chartData.value.length === 0) return 1;
      return Math.max(...chartData.value.map((d) => d.revenue || 0), 1);
    });
    const paymentMethods = computed(() => {
      const methods = {};
      filteredPayments.value.forEach((p) => {
        const method = p.metodo_pago || "Otro";
        methods[method] = (methods[method] || 0) + 1;
      });
      return methods;
    });
    const totalPayments = computed(() => {
      return Object.values(paymentMethods.value).reduce((sum, count) => sum + count, 0);
    });
    const topVehicles = computed(() => {
      const vehicles = {};
      filteredReservations.value.forEach((r) => {
        if (r.vehiculo) {
          const key = r.vehiculo.id;
          if (!vehicles[key]) {
            vehicles[key] = {
              name: `${r.vehiculo.marca} ${r.vehiculo.modelo}`,
              categoria: r.vehiculo.categoria,
              rentals: 0
            };
          }
          vehicles[key].rentals++;
        }
      });
      return Object.values(vehicles).sort((a, b) => b.rentals - a.rentals);
    });
    const filteredReservations = computed(() => {
      return reservas.value.filter((r) => {
        const rDate = new Date(r.fecha_reserva);
        return rDate >= new Date(dateRange.value.start) && rDate <= new Date(dateRange.value.end);
      });
    });
    const filteredPayments = computed(() => {
      return pagos.value.filter((p) => {
        const pDate = new Date(p.fecha_pago);
        return pDate >= new Date(dateRange.value.start) && pDate <= new Date(dateRange.value.end);
      });
    });
    const formatDate = (date) => {
      if (!date) return "-";
      return new Date(date).toLocaleDateString("es-ES", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
      });
    };
    const getStatusBadgeClass = (status) => {
      const baseClass = "px-3 py-1 rounded-full text-xs font-semibold";
      switch (status) {
        case "Completada":
          return `${baseClass} bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200`;
        case "Pendiente":
          return `${baseClass} bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200`;
        case "Cancelada":
          return `${baseClass} bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200`;
        default:
          return `${baseClass} bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-200`;
      }
    };
    const revenueGrowth = ref(12.5);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen bg-background-light dark:bg-background-dark" }, _attrs))} data-v-d3ca1315><header class="sticky top-0 z-50 bg-white dark:bg-surface-dark border-b border-border-light dark:border-slate-800 shadow-sm" data-v-d3ca1315><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4" data-v-d3ca1315><div class="flex items-center justify-between" data-v-d3ca1315><h1 class="text-3xl font-bold text-primary dark:text-brand-yellow" data-v-d3ca1315>Reportes y Análisis</h1>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/admin",
        class: "px-4 py-2 rounded-lg bg-primary hover:bg-primary/90 text-white font-medium transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` Volver `);
          } else {
            return [
              createTextVNode(" Volver ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div></header><main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" data-v-d3ca1315>`);
      if (unref(error)) {
        _push(`<div class="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4 mb-6" data-v-d3ca1315><p class="text-red-700 dark:text-red-400" data-v-d3ca1315>Error: ${ssrInterpolate(unref(error))}</p></div>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(isLoading)) {
        _push(`<div class="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 mb-6" data-v-d3ca1315><p class="text-blue-700 dark:text-blue-400" data-v-d3ca1315>Cargando datos... Reservas: ${ssrInterpolate(unref(reservas).length)}, Pagos: ${ssrInterpolate(unref(pagos).length)}</p></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div class="bg-white dark:bg-surface-dark rounded-lg shadow p-6 border border-border-light dark:border-slate-800 mb-6" data-v-d3ca1315><h2 class="text-lg font-bold text-text-main dark:text-white mb-4" data-v-d3ca1315>Filtros de Período</h2><div class="grid grid-cols-1 md:grid-cols-4 gap-4" data-v-d3ca1315><div data-v-d3ca1315><label class="block text-sm font-medium text-text-main dark:text-slate-300 mb-2" data-v-d3ca1315>Desde</label><input${ssrRenderAttr("value", unref(dateRange).start)} type="date" class="w-full rounded-lg border border-border-light dark:border-slate-700 bg-background-light dark:bg-background-dark text-text-main dark:text-white px-3 py-2" data-v-d3ca1315></div><div data-v-d3ca1315><label class="block text-sm font-medium text-text-main dark:text-slate-300 mb-2" data-v-d3ca1315>Hasta</label><input${ssrRenderAttr("value", unref(dateRange).end)} type="date" class="w-full rounded-lg border border-border-light dark:border-slate-700 bg-background-light dark:bg-background-dark text-text-main dark:text-white px-3 py-2" data-v-d3ca1315></div><div data-v-d3ca1315><label class="block text-sm font-medium text-text-main dark:text-slate-300 mb-2" data-v-d3ca1315>Agrupar por</label><select class="w-full rounded-lg border border-border-light dark:border-slate-700 bg-background-light dark:bg-background-dark text-text-main dark:text-white px-3 py-2" data-v-d3ca1315><option value="daily" data-v-d3ca1315${ssrIncludeBooleanAttr(Array.isArray(unref(groupBy)) ? ssrLooseContain(unref(groupBy), "daily") : ssrLooseEqual(unref(groupBy), "daily")) ? " selected" : ""}>Diario</option><option value="weekly" data-v-d3ca1315${ssrIncludeBooleanAttr(Array.isArray(unref(groupBy)) ? ssrLooseContain(unref(groupBy), "weekly") : ssrLooseEqual(unref(groupBy), "weekly")) ? " selected" : ""}>Semanal</option><option value="monthly" data-v-d3ca1315${ssrIncludeBooleanAttr(Array.isArray(unref(groupBy)) ? ssrLooseContain(unref(groupBy), "monthly") : ssrLooseEqual(unref(groupBy), "monthly")) ? " selected" : ""}>Mensual</option></select></div><div class="flex items-end" data-v-d3ca1315><button class="w-full rounded-lg bg-primary hover:bg-primary/90 text-white font-medium py-2 transition-colors" data-v-d3ca1315> Aplicar Filtros </button></div></div></div><div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8" data-v-d3ca1315><div class="bg-white dark:bg-surface-dark rounded-lg shadow p-6 border border-border-light dark:border-slate-800" data-v-d3ca1315><div class="flex items-center justify-between" data-v-d3ca1315><div data-v-d3ca1315><p class="text-text-muted dark:text-slate-400 text-sm font-medium" data-v-d3ca1315>Ingresos Totales</p><p class="text-3xl font-bold text-text-main dark:text-white mt-2" data-v-d3ca1315>$${ssrInterpolate(unref(totalRevenue).toFixed(2))}</p>`);
      if (unref(revenueGrowth) > 0) {
        _push(`<p class="text-xs text-green-600 dark:text-green-400 mt-2" data-v-d3ca1315>↑ ${ssrInterpolate(unref(revenueGrowth))}% vs período anterior</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><span class="material-icons text-4xl text-green-500 opacity-20" data-v-d3ca1315>trending_up</span></div></div><div class="bg-white dark:bg-surface-dark rounded-lg shadow p-6 border border-border-light dark:border-slate-800" data-v-d3ca1315><div class="flex items-center justify-between" data-v-d3ca1315><div data-v-d3ca1315><p class="text-text-muted dark:text-slate-400 text-sm font-medium" data-v-d3ca1315>Total de Reservas</p><p class="text-3xl font-bold text-text-main dark:text-white mt-2" data-v-d3ca1315>${ssrInterpolate(unref(totalReservations))}</p><p class="text-xs text-blue-600 dark:text-blue-400 mt-2" data-v-d3ca1315>${ssrInterpolate(unref(completedReservations))} completadas</p></div><span class="material-icons text-4xl text-blue-500 opacity-20" data-v-d3ca1315>event_note</span></div></div><div class="bg-white dark:bg-surface-dark rounded-lg shadow p-6 border border-border-light dark:border-slate-800" data-v-d3ca1315><div class="flex items-center justify-between" data-v-d3ca1315><div data-v-d3ca1315><p class="text-text-muted dark:text-slate-400 text-sm font-medium" data-v-d3ca1315>Valor Promedio de Reserva</p><p class="text-3xl font-bold text-text-main dark:text-white mt-2" data-v-d3ca1315>$${ssrInterpolate(unref(averageReservationValue).toFixed(2))}</p><p class="text-xs text-purple-600 dark:text-purple-400 mt-2" data-v-d3ca1315>Por transacción</p></div><span class="material-icons text-4xl text-purple-500 opacity-20" data-v-d3ca1315>calculate</span></div></div><div class="bg-white dark:bg-surface-dark rounded-lg shadow p-6 border border-border-light dark:border-slate-800" data-v-d3ca1315><div class="flex items-center justify-between" data-v-d3ca1315><div data-v-d3ca1315><p class="text-text-muted dark:text-slate-400 text-sm font-medium" data-v-d3ca1315>Tasa de Conversión</p><p class="text-3xl font-bold text-text-main dark:text-white mt-2" data-v-d3ca1315>${ssrInterpolate(unref(conversionRate).toFixed(1))}%</p><p class="text-xs text-orange-600 dark:text-orange-400 mt-2" data-v-d3ca1315>Desde búsquedas</p></div><span class="material-icons text-4xl text-orange-500 opacity-20" data-v-d3ca1315>bar_chart</span></div></div></div><div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8" data-v-d3ca1315><div class="bg-white dark:bg-surface-dark rounded-lg shadow p-6 border border-border-light dark:border-slate-800" data-v-d3ca1315><h3 class="text-lg font-bold text-text-main dark:text-white mb-4" data-v-d3ca1315>Ingresos por ${ssrInterpolate(unref(groupBy) === "daily" ? "Día" : unref(groupBy) === "weekly" ? "Semana" : "Mes")}</h3>`);
      if (unref(chartData).length > 0) {
        _push(`<div class="space-y-4" data-v-d3ca1315><div class="h-80 flex items-end gap-3 border-l-2 border-b-2 border-slate-300 dark:border-slate-600 p-4 bg-slate-50 dark:bg-slate-900/20 rounded" data-v-d3ca1315><!--[-->`);
        ssrRenderList(unref(chartData), (data, idx) => {
          _push(`<div class="flex-1 flex flex-col items-center h-full justify-end" data-v-d3ca1315><div class="w-full bg-gradient-to-t from-primary to-primary/50 dark:from-brand-yellow dark:to-brand-yellow/50 rounded-t-lg transition-all duration-300 hover:opacity-80 shadow-sm relative group" style="${ssrRenderStyle({ height: `${Math.max(data.revenue / unref(maxRevenue) * 280, 10)}px` })}" data-v-d3ca1315><div class="absolute -top-8 left-0 right-0 text-center opacity-0 group-hover:opacity-100 transition-opacity text-sm font-bold text-text-main dark:text-white bg-white dark:bg-surface-dark px-2 py-1 rounded shadow" data-v-d3ca1315> $${ssrInterpolate(data.revenue.toFixed(2))}</div></div><span class="text-xs text-text-muted dark:text-slate-400 mt-3 text-center font-medium" data-v-d3ca1315>${ssrInterpolate(data.label)}</span></div>`);
        });
        _push(`<!--]--></div></div>`);
      } else {
        _push(`<p class="text-center text-text-muted dark:text-slate-400 py-12" data-v-d3ca1315>No hay datos disponibles para el período seleccionado</p>`);
      }
      _push(`</div><div class="bg-white dark:bg-surface-dark rounded-lg shadow p-6 border border-border-light dark:border-slate-800" data-v-d3ca1315><h3 class="text-lg font-bold text-text-main dark:text-white mb-4" data-v-d3ca1315>Estado de Reservas</h3><div class="space-y-4" data-v-d3ca1315><div class="flex items-center justify-between" data-v-d3ca1315><div class="flex items-center gap-3" data-v-d3ca1315><div class="w-4 h-4 rounded bg-green-500" data-v-d3ca1315></div><span class="text-text-main dark:text-white" data-v-d3ca1315>Completadas</span></div><div class="flex items-center gap-4" data-v-d3ca1315><span class="text-2xl font-bold text-text-main dark:text-white" data-v-d3ca1315>${ssrInterpolate(unref(completedReservations))}</span><span class="text-sm text-text-muted dark:text-slate-400" data-v-d3ca1315>${ssrInterpolate((unref(completedReservations) / Math.max(unref(totalReservations), 1) * 100).toFixed(1))}%</span></div></div><div class="flex items-center justify-between" data-v-d3ca1315><div class="flex items-center gap-3" data-v-d3ca1315><div class="w-4 h-4 rounded bg-yellow-500" data-v-d3ca1315></div><span class="text-text-main dark:text-white" data-v-d3ca1315>Pendientes</span></div><div class="flex items-center gap-4" data-v-d3ca1315><span class="text-2xl font-bold text-text-main dark:text-white" data-v-d3ca1315>${ssrInterpolate(unref(pendingReservations))}</span><span class="text-sm text-text-muted dark:text-slate-400" data-v-d3ca1315>${ssrInterpolate((unref(pendingReservations) / Math.max(unref(totalReservations), 1) * 100).toFixed(1))}%</span></div></div><div class="flex items-center justify-between" data-v-d3ca1315><div class="flex items-center gap-3" data-v-d3ca1315><div class="w-4 h-4 rounded bg-red-500" data-v-d3ca1315></div><span class="text-text-main dark:text-white" data-v-d3ca1315>Canceladas</span></div><div class="flex items-center gap-4" data-v-d3ca1315><span class="text-2xl font-bold text-text-main dark:text-white" data-v-d3ca1315>${ssrInterpolate(unref(cancelledReservations))}</span><span class="text-sm text-text-muted dark:text-slate-400" data-v-d3ca1315>${ssrInterpolate((unref(cancelledReservations) / Math.max(unref(totalReservations), 1) * 100).toFixed(1))}%</span></div></div></div></div></div><div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8" data-v-d3ca1315><div class="bg-white dark:bg-surface-dark rounded-lg shadow p-6 border border-border-light dark:border-slate-800" data-v-d3ca1315><h3 class="text-lg font-bold text-text-main dark:text-white mb-6" data-v-d3ca1315>Métodos de Pago Utilizados</h3>`);
      if (unref(totalPayments) > 0) {
        _push(`<div class="space-y-5" data-v-d3ca1315><!--[-->`);
        ssrRenderList(unref(paymentMethods), (count, method) => {
          _push(`<div class="flex flex-col gap-2" data-v-d3ca1315><div class="flex items-center justify-between" data-v-d3ca1315><span class="text-text-main dark:text-white font-medium" data-v-d3ca1315>${ssrInterpolate(method)}</span><div class="flex items-center gap-2" data-v-d3ca1315><span class="text-lg font-bold text-primary dark:text-brand-yellow" data-v-d3ca1315>${ssrInterpolate(count)}</span><span class="text-sm text-text-muted dark:text-slate-400" data-v-d3ca1315>(${ssrInterpolate((count / unref(totalPayments) * 100).toFixed(1))}%)</span></div></div><div class="w-full h-3 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden shadow-sm" data-v-d3ca1315><div class="h-full bg-gradient-to-r from-primary to-primary/60 dark:from-brand-yellow dark:to-brand-yellow/60 rounded-full transition-all duration-500 shadow-md" style="${ssrRenderStyle({ width: `${count / unref(totalPayments) * 100 || 0}%` })}" data-v-d3ca1315></div></div></div>`);
        });
        _push(`<!--]--></div>`);
      } else {
        _push(`<div class="text-center text-text-muted dark:text-slate-400 py-8" data-v-d3ca1315> No hay datos de pagos disponibles </div>`);
      }
      _push(`</div><div class="bg-white dark:bg-surface-dark rounded-lg shadow p-6 border border-border-light dark:border-slate-800" data-v-d3ca1315><h3 class="text-lg font-bold text-text-main dark:text-white mb-4" data-v-d3ca1315>Vehículos Más Rentados</h3><div class="space-y-3" data-v-d3ca1315><!--[-->`);
      ssrRenderList(unref(topVehicles).slice(0, 5), (vehicle, idx) => {
        _push(`<div class="flex items-center justify-between p-3 rounded-lg bg-slate-50 dark:bg-slate-800" data-v-d3ca1315><div data-v-d3ca1315><p class="font-medium text-text-main dark:text-white" data-v-d3ca1315>${ssrInterpolate(vehicle.name)}</p><p class="text-xs text-text-muted dark:text-slate-400" data-v-d3ca1315>${ssrInterpolate(vehicle.categoria)}</p></div><span class="text-lg font-bold text-primary" data-v-d3ca1315>${ssrInterpolate(vehicle.rentals)}</span></div>`);
      });
      _push(`<!--]--></div></div></div><div class="bg-white dark:bg-surface-dark rounded-lg shadow p-6 border border-border-light dark:border-slate-800 mb-8" data-v-d3ca1315><h3 class="text-lg font-bold text-text-main dark:text-white mb-4" data-v-d3ca1315>Resumen de Reservas del Período</h3><div class="overflow-x-auto" data-v-d3ca1315><table class="w-full text-sm" data-v-d3ca1315><thead class="bg-slate-50 dark:bg-slate-900 border-b border-border-light dark:border-slate-700" data-v-d3ca1315><tr data-v-d3ca1315><th class="px-6 py-3 text-left font-semibold text-text-main dark:text-white" data-v-d3ca1315>ID Reserva</th><th class="px-6 py-3 text-left font-semibold text-text-main dark:text-white" data-v-d3ca1315>Usuario</th><th class="px-6 py-3 text-left font-semibold text-text-main dark:text-white" data-v-d3ca1315>Vehículo</th><th class="px-6 py-3 text-left font-semibold text-text-main dark:text-white" data-v-d3ca1315>Monto</th><th class="px-6 py-3 text-left font-semibold text-text-main dark:text-white" data-v-d3ca1315>Estado</th><th class="px-6 py-3 text-left font-semibold text-text-main dark:text-white" data-v-d3ca1315>Fecha</th></tr></thead><tbody data-v-d3ca1315><!--[-->`);
      ssrRenderList(unref(filteredReservations).slice(0, 10), (reserva) => {
        _push(`<tr class="border-b border-border-light dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800" data-v-d3ca1315><td class="px-6 py-4 text-text-main dark:text-white font-medium" data-v-d3ca1315>#${ssrInterpolate(reserva.id)}</td><td class="px-6 py-4 text-text-main dark:text-white" data-v-d3ca1315>${ssrInterpolate(reserva.usuario?.nombre)} ${ssrInterpolate(reserva.usuario?.apellido)}</td><td class="px-6 py-4 text-text-main dark:text-white" data-v-d3ca1315>${ssrInterpolate(reserva.vehiculo?.marca)} ${ssrInterpolate(reserva.vehiculo?.modelo)}</td><td class="px-6 py-4 text-text-main dark:text-white font-medium" data-v-d3ca1315>$${ssrInterpolate(reserva.precioTotal?.toFixed(2) || "0.00")}</td><td class="px-6 py-4" data-v-d3ca1315><span class="${ssrRenderClass([getStatusBadgeClass(reserva.estado), "px-3 py-1 rounded-full text-xs font-semibold"])}" data-v-d3ca1315>${ssrInterpolate(reserva.estado)}</span></td><td class="px-6 py-4 text-text-muted dark:text-slate-400" data-v-d3ca1315>${ssrInterpolate(formatDate(reserva.fecha_reserva))}</td></tr>`);
      });
      _push(`<!--]--></tbody></table>`);
      if (unref(filteredReservations).length === 0) {
        _push(`<div class="text-center py-12" data-v-d3ca1315><p class="text-text-muted dark:text-slate-400" data-v-d3ca1315>No hay reservas en el período seleccionado</p></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div><div class="bg-white dark:bg-surface-dark rounded-lg shadow p-6 border border-border-light dark:border-slate-800" data-v-d3ca1315><h3 class="text-lg font-bold text-text-main dark:text-white mb-4" data-v-d3ca1315>Exportar Datos</h3><div class="grid grid-cols-1 md:grid-cols-3 gap-4" data-v-d3ca1315><button class="flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-border-light dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-text-main dark:text-white font-medium" data-v-d3ca1315><span class="material-icons text-sm" data-v-d3ca1315>download</span> Exportar a CSV </button><button class="flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-border-light dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-text-main dark:text-white font-medium" data-v-d3ca1315><span class="material-icons text-sm" data-v-d3ca1315>picture_as_pdf</span> Exportar a PDF </button><button class="flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-border-light dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-text-main dark:text-white font-medium" data-v-d3ca1315><span class="material-icons text-sm" data-v-d3ca1315>print</span> Imprimir </button></div></div></main></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/reportes.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const reportes = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-d3ca1315"]]);
export {
  reportes as default
};
//# sourceMappingURL=reportes-2NYMyv1m.js.map
