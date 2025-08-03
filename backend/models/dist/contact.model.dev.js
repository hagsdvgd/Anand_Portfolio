"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;

var _mongoose = _interopRequireDefault(require("mongoose"));

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { "default": obj }; }

var ContactSchema = new _mongoose["default"].Schema({
  name: String,
  email: String,
  message: String,
  date: {
    type: Date,
    "default": Date.now
  }
});

var _default = _mongoose["default"].model('Contact', ContactSchema);

exports["default"] = _default;
//# sourceMappingURL=contact.model.dev.js.map
