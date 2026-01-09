"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const http_1 = __importDefault(require("http"));
const app = (0, express_1.default)();
const server = http_1.default.createServer(app);
app.use(express_1.default.static("/public"));
app.get('/', (req, res) => {
    return res.sendFile("/public/index.html");
});
server.listen(9000, () => console.log(`Server Started at ${9000}`));
//# sourceMappingURL=index.js.map