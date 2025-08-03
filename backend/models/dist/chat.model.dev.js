"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;

var _mongoose = _interopRequireDefault(require("mongoose"));

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { "default": obj }; }

var chatSchema = new _mongoose["default"].Schema({
  question: String,
  answer: String,
  createdAt: {
    type: Date,
    "default": Date.now
  }
});

var _default = _mongoose["default"].model('ChatMessage', chatSchema);

exports["default"] = _default;
//# sourceMappingURL=chat.model.dev.js.map
