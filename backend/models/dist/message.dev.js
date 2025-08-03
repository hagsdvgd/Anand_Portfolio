"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;

var _mongoose = _interopRequireDefault(require("mongoose"));

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { "default": obj }; }

// models/Message.js
var messageSchema = new _mongoose["default"].Schema({
  userPrompt: String,
  aiResponse: String,
  createdAt: {
    type: Date,
    "default": Date.now
  }
});

var _default = _mongoose["default"].model('Message', messageSchema);

exports["default"] = _default;
//# sourceMappingURL=message.dev.js.map
