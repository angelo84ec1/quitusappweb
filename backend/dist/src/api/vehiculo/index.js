"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.route = exports.controller = exports.service = void 0;
var vehiculo_1 = require("./services/vehiculo");
Object.defineProperty(exports, "service", { enumerable: true, get: function () { return __importDefault(vehiculo_1).default; } });
var vehiculo_2 = require("./controllers/vehiculo");
Object.defineProperty(exports, "controller", { enumerable: true, get: function () { return __importDefault(vehiculo_2).default; } });
var routes_1 = require("./routes");
Object.defineProperty(exports, "route", { enumerable: true, get: function () { return __importDefault(routes_1).default; } });
