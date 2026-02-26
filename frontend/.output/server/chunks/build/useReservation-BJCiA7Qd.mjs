const useReservation = () => {
  const getSearchParams = () => {
    return null;
  };
  const saveSearchParams = (params) => {
  };
  const getSelectedVehicle = () => {
    return null;
  };
  const saveSelectedVehicle = (vehicle) => {
  };
  const calculateDays = (startDate, endDate, startTime, endTime) => {
    const [startYear, startMonth, startDay] = startDate.split("-").map(Number);
    const [endYear, endMonth, endDay] = endDate.split("-").map(Number);
    let startHour = 0;
    let startMinute = 0;
    let endHour = 0;
    let endMinute = 0;
    if (startTime) {
      const [sHour, sMinute] = startTime.split(":").map(Number);
      startHour = sHour;
      startMinute = sMinute;
    }
    if (endTime) {
      const [eHour, eMinute] = endTime.split(":").map(Number);
      endHour = eHour;
      endMinute = eMinute;
    }
    const start = new Date(Date.UTC(startYear, startMonth - 1, startDay, startHour, startMinute, 0));
    const end = new Date(Date.UTC(endYear, endMonth - 1, endDay, endHour, endMinute, 0));
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.floor(diffTime / (1e3 * 60 * 60 * 24));
    const diffHours = Math.floor(diffTime % (1e3 * 60 * 60 * 24) / (1e3 * 60 * 60));
    const totalDays = diffHours > 0 ? diffDays + 1 : diffDays;
    return Math.max(1, totalDays);
  };
  const getPriceForDays = (vehicle, days) => {
    let price = 0;
    if (days >= 1 && days <= 4) price = vehicle.precio_1_4_dias || vehicle.precio_dia;
    else if (days >= 5 && days <= 8) price = vehicle.precio_5_8_dias || vehicle.precio_dia;
    else if (days >= 9 && days <= 14) price = vehicle.precio_9_14_dias || vehicle.precio_dia;
    else if (days >= 15 && days <= 21) price = vehicle.precio_15_21_dias || vehicle.precio_dia;
    else if (days >= 22 && days <= 27) price = vehicle.precio_22_27_dias || vehicle.precio_dia;
    else if (days >= 28) price = vehicle.precio_28_mas_dias || vehicle.precio_dia;
    else price = vehicle.precio_1_4_dias || vehicle.precio_dia;
    return price || vehicle.precio_dia || 0;
  };
  const calculateTotalPrice = (vehicle, days) => {
    const pricePerDay = getPriceForDays(vehicle, days);
    return pricePerDay * days;
  };
  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    const [year, month, day] = dateStr.split("-").map(Number);
    const date = new Date(Date.UTC(year, month - 1, day, 12, 0, 0));
    return date.toLocaleDateString("es-ES", {
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone: "UTC"
      // Use UTC to avoid timezone shifts
    });
  };
  const formatDateTime = (dateStr, timeStr) => {
    const dateFormatted = formatDate(dateStr);
    if (timeStr) {
      return `${dateFormatted} \u2022 ${timeStr}`;
    }
    return dateFormatted;
  };
  const saveDriverInfo = (driverInfo) => {
  };
  const getDriverInfo = () => {
    return null;
  };
  const saveRegistrationData = (userData) => {
  };
  const getRegistrationData = () => {
    return null;
  };
  const savePaymentInfo = (paymentInfo) => {
  };
  const getPaymentInfo = () => {
    return null;
  };
  const saveUserId = (userId) => {
  };
  const getUserId = () => {
    return null;
  };
  const clearAllBookingData = () => {
  };
  const clearSessionData = () => {
  };
  const enrichVehicle = (vehicle) => {
    const luggageDefaults = {
      "ECONOMICOS": 2,
      "SEDANES": 3,
      "SUV": 4,
      "PASAJEROS_7": 4,
      "VANS": 6,
      "CAMIONETAS": 2,
      "LUJO": 4
    };
    let categoria = vehicle.categoria;
    if (!categoria) {
      const modelo = (vehicle.modelo || "").toUpperCase();
      const marca = (vehicle.marca || "").toUpperCase();
      if (modelo.includes("SPARK") || modelo.includes("CHEVROLET") || marca.includes("SUZUKI")) {
        categoria = "ECONOMICOS";
      } else if (modelo.includes("CIVIC") || modelo.includes("COROLLA") || modelo.includes("ELANTRA")) {
        categoria = "SEDANES";
      } else if (modelo.includes("TRACKER") || modelo.includes("TRACKER") || modelo.includes("4RUNNER")) {
        categoria = "SUV";
      } else {
        categoria = "SEDANES";
      }
    }
    return {
      ...vehicle,
      categoria,
      maletas: vehicle.maletas || luggageDefaults[categoria] || 2
    };
  };
  return {
    getSearchParams,
    saveSearchParams,
    getSelectedVehicle,
    saveSelectedVehicle,
    calculateDays,
    getPriceForDays,
    calculateTotalPrice,
    formatDate,
    formatDateTime,
    clearSessionData,
    enrichVehicle,
    saveDriverInfo,
    getDriverInfo,
    saveRegistrationData,
    getRegistrationData,
    savePaymentInfo,
    getPaymentInfo,
    saveUserId,
    getUserId,
    clearAllBookingData
  };
};

export { useReservation as u };
//# sourceMappingURL=useReservation-BJCiA7Qd.mjs.map
