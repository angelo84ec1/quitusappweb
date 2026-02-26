"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.route = exports.service = exports.controller = void 0;
var contacto_1 = require("./controllers/contacto");
Object.defineProperty(exports, "controller", { enumerable: true, get: function () { return __importDefault(contacto_1).default; } });
var contacto_2 = require("./services/contacto");
Object.defineProperty(exports, "service", { enumerable: true, get: function () { return __importDefault(contacto_2).default; } });
var routes_1 = require("./routes");
Object.defineProperty(exports, "route", { enumerable: true, get: function () { return __importDefault(routes_1).default; } });
