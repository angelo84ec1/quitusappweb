"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.route = exports.service = exports.controller = void 0;
var reserva_1 = require("./controllers/reserva");
Object.defineProperty(exports, "controller", { enumerable: true, get: function () { return __importDefault(reserva_1).default; } });
var reserva_2 = require("./services/reserva");
Object.defineProperty(exports, "service", { enumerable: true, get: function () { return __importDefault(reserva_2).default; } });
var routes_1 = require("./routes");
Object.defineProperty(exports, "route", { enumerable: true, get: function () { return __importDefault(routes_1).default; } });
