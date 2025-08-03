"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;

var _express = _interopRequireDefault(require("express"));

var _openai = _interopRequireDefault(require("openai"));

var _dotenv = _interopRequireDefault(require("dotenv"));

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { "default": obj }; }

// routes/ai.routes.js
_dotenv["default"].config();

var router = _express["default"].Router();

var openai = new _openai["default"]({
  apiKey: process.env.OPENAI_API_KEY
});
router.post('/', function _callee(req, res) {
  var message, response;
  return regeneratorRuntime.async(function _callee$(_context) {
    while (1) {
      switch (_context.prev = _context.next) {
        case 0:
          message = req.body.message;
          _context.prev = 1;
          _context.next = 4;
          return regeneratorRuntime.awrap(openai.chat.completions.create({
            model: 'gpt-4',
            messages: [{
              role: 'user',
              content: message
            }]
          }));

        case 4:
          response = _context.sent;
          res.json({
            reply: response.choices[0].message.content
          });
          _context.next = 12;
          break;

        case 8:
          _context.prev = 8;
          _context.t0 = _context["catch"](1);
          console.error('OpenAI Error:', _context.t0);
          res.status(500).json({
            error: 'Failed to fetch AI response.'
          });

        case 12:
        case "end":
          return _context.stop();
      }
    }
  }, null, null, [[1, 8]]);
});
var _default = router;
exports["default"] = _default;
//# sourceMappingURL=ai.routes.dev.js.map
