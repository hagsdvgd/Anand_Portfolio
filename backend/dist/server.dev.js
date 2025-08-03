"use strict";

var _express = _interopRequireDefault(require("express"));

var _dotenv = _interopRequireDefault(require("dotenv"));

var _cors = _interopRequireDefault(require("cors"));

var _mongoose = _interopRequireDefault(require("mongoose"));

var _contactRoutes = _interopRequireDefault(require("./routes/contact.routes.js"));

var _aiRoutes = _interopRequireDefault(require("./routes/ai.routes.js"));

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { "default": obj }; }

// server.js
// Load environment variables
_dotenv["default"].config(); // Connect to MongoDB


_mongoose["default"].connect(process.env.MONGODB_URI).then(function () {
  return console.log('✅ MongoDB connected');
})["catch"](function (err) {
  return console.error('❌ MongoDB error:', err);
});

var app = (0, _express["default"])();
var PORT = process.env.PORT || 5000; // Middleware

app.use((0, _cors["default"])());
app.use(_express["default"].json()); // Routes

app.use('/api/contact', _contactRoutes["default"]);
app.use('/api/ask', _aiRoutes["default"]); // Health Check

app.get('/', function (req, res) {
  return res.send('🧠 Backend is working!');
}); // Start Server

app.listen(PORT, function () {
  console.log("\uD83D\uDE80 Server is running on http://localhost:".concat(PORT));
});
//# sourceMappingURL=server.dev.js.map
