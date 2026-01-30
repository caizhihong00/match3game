"use strict";
cc._RF.push(module, 'e1b90/rohdEk4SdmmEZANaD', 'Helloworld');
// Script/Helloworld.ts

"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var Helloworld = /** @class */ (function (_super) {
    __extends(Helloworld, _super);
    function Helloworld() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.label = null;
        _this.levelId = 1;
        _this.gridSize = 8;
        _this.totalLevels = 15;
        _this.storageKey = 'candy_master_user';
        _this.avatarEmojis = ['🧁', '🍬', '🍭', '🍩', '🍓', '🍏'];
        _this.candyEmojis = ['🍓', '🍋', '🍬', '🍇', '🍏', '🍊'];
        _this.candyColors = [
            new cc.Color(248, 113, 113),
            new cc.Color(251, 191, 36),
            new cc.Color(244, 114, 182),
            new cc.Color(167, 139, 250),
            new cc.Color(74, 222, 128),
            new cc.Color(96, 165, 250),
        ];
        _this.grid = [];
        _this.cellNodes = [];
        _this.cellLabels = [];
        _this.cellGraphics = [];
        _this.selected = null;
        _this.isProcessing = false;
        _this.gameState = 'home';
        _this.score = 0;
        _this.moves = 25;
        _this.target = 0;
        _this.rewardApplied = false;
        _this.dragStartPos = null;
        _this.dragStartCell = null;
        _this.dragSwapped = false;
        _this.boardPixelSize = 0;
        _this.topInset = 0;
        _this.homeRoot = null;
        _this.mapRoot = null;
        _this.profileRoot = null;
        _this.gameRoot = null;
        _this.boardRoot = null;
        _this.scoreLabel = null;
        _this.movesLabel = null;
        _this.levelLabel = null;
        _this.targetLabel = null;
        _this.targetFill = null;
        _this.targetFillGraphics = null;
        _this.modalRoot = null;
        _this.modalTitle = null;
        _this.modalScore = null;
        _this.modalPrimaryLabel = null;
        _this.mapUserName = null;
        _this.mapUserLevel = null;
        _this.mapUserStars = null;
        _this.mapUserScore = null;
        _this.mapAvatarLabel = null;
        _this.mapAvatarSprite = null;
        _this.mapAvatarFallback = null;
        _this.levelButtons = [];
        _this.levelButtonLabels = [];
        _this.levelStarsLabels = [];
        _this.mapScrollView = null;
        _this.mapScrollContent = null;
        _this.profileName = null;
        _this.profileLevel = null;
        _this.profileStars = null;
        _this.profileScore = null;
        _this.profileLevels = null;
        _this.profileAvatarSprite = null;
        _this.profileAvatarFallback = null;
        _this.user = null;
        return _this;
    }
    Helloworld.prototype.onLoad = function () {
        this.node.removeAllChildren();
        this.topInset = this.getTopInset();
        this.loadUser();
        this.target = 1000 + this.levelId * 500;
        this.createHomeUI();
        this.createMapUI();
        this.createProfileUI();
        this.createGameUI();
        this.showHome();
    };
    Helloworld.prototype.createHomeUI = function () {
        var _this = this;
        var size = this.node.getContentSize();
        var topY = size.height / 2 - this.topInset;
        var bottomY = -size.height / 2;
        this.homeRoot = new cc.Node('HomeRoot');
        this.homeRoot.setContentSize(size);
        this.homeRoot.parent = this.node;
        var bg = this.createRectNode(this.homeRoot, size, new cc.Color(236, 72, 153), 'HomeBg');
        bg.opacity = 220;
        var title = this.createLabelNode(this.homeRoot, '糖果\n大师', 64, new cc.Color(255, 255, 255));
        title.node.setPosition(0, topY - 180);
        title.lineHeight = 70;
        title.horizontalAlign = cc.Label.HorizontalAlign.CENTER;
        var sub = this.createLabelNode(this.homeRoot, '欢迎来到糖果谷', 18, new cc.Color(255, 255, 255));
        sub.node.setPosition(0, topY - 250);
        sub.node.opacity = 180;
        var playBtn = this.createCircleButton(this.homeRoot, 120, new cc.Color(248, 113, 113), '开始');
        playBtn.node.setPosition(0, 10);
        playBtn.node.on(cc.Node.EventType.TOUCH_END, function () { return _this.handlePlay(); });
        var profileBtn = this.createRectNode(this.homeRoot, new cc.Size(160, 44), new cc.Color(255, 255, 255), 'ProfileBtn');
        profileBtn.setPosition(0, bottomY + 140);
        profileBtn.opacity = 200;
        profileBtn.on(cc.Node.EventType.TOUCH_END, function () { return _this.showProfile(); });
        var profileLabel = this.createLabelNode(profileBtn, '个人中心', 16, new cc.Color(236, 72, 153));
        profileLabel.node.setPosition(0, 0);
        var footer = this.createLabelNode(this.homeRoot, '2024 糖果谷工作室', 14, new cc.Color(255, 255, 255));
        footer.node.setPosition(0, bottomY + 40);
        footer.node.opacity = 140;
    };
    Helloworld.prototype.createGameUI = function () {
        var size = this.node.getContentSize();
        this.gameRoot = new cc.Node('GameRoot');
        this.gameRoot.setContentSize(size);
        this.gameRoot.parent = this.node;
        var bg = this.createRectNode(this.gameRoot, size, new cc.Color(244, 114, 182), 'GameBg');
        bg.opacity = 235;
        this.createHeader();
        this.createTargetBar();
        this.createBoard();
        this.createFooter();
        this.createModal();
    };
    Helloworld.prototype.createHeader = function () {
        var _this = this;
        var size = this.node.getContentSize();
        var topY = size.height / 2 - this.topInset;
        var edgeX = size.width / 2 - 100;
        var backX = -size.width / 2 + 70;
        var scoreX = backX + 120;
        var movesX = size.width / 2 - 90;
        var header = new cc.Node('Header');
        header.parent = this.gameRoot;
        header.setPosition(0, topY - 70);
        var backBtn = this.createRectNode(header, new cc.Size(80, 32), new cc.Color(255, 255, 255), 'BackBtn');
        backBtn.setPosition(backX, 0);
        backBtn.opacity = 200;
        backBtn.on(cc.Node.EventType.TOUCH_END, function () { return _this.showHome(); });
        var backLabel = this.createLabelNode(backBtn, '返回', 12, new cc.Color(107, 114, 128));
        backLabel.node.setPosition(0, 0);
        var scoreTitle = this.createLabelNode(header, '得分', 14, new cc.Color(255, 255, 255));
        scoreTitle.node.setPosition(scoreX, 10);
        scoreTitle.node.opacity = 180;
        this.scoreLabel = this.createLabelNode(header, '0', 28, new cc.Color(255, 255, 255));
        this.scoreLabel.node.setPosition(scoreX, -18);
        var movesTitle = this.createLabelNode(header, '步数', 14, new cc.Color(255, 255, 255));
        movesTitle.node.setPosition(movesX, 10);
        movesTitle.node.opacity = 180;
        this.movesLabel = this.createLabelNode(header, '25', 28, new cc.Color(255, 255, 255));
        this.movesLabel.node.setPosition(movesX, -18);
        this.levelLabel = this.createLabelNode(header, '第 1 关', 16, new cc.Color(255, 255, 255));
        this.levelLabel.node.setPosition(0, 0);
        this.levelLabel.node.opacity = 200;
    };
    Helloworld.prototype.createTargetBar = function () {
        var size = this.node.getContentSize();
        var topY = size.height / 2 - this.topInset;
        var barRoot = new cc.Node('TargetBar');
        barRoot.parent = this.gameRoot;
        barRoot.setPosition(0, topY - 130);
        var barSize = new cc.Size(360, 16);
        var barBg = this.createRectNode(barRoot, barSize, new cc.Color(255, 255, 255), 'TargetBg');
        barBg.opacity = 80;
        this.targetFill = new cc.Node('TargetFill');
        this.targetFill.parent = barRoot;
        this.targetFill.setContentSize(barSize);
        this.targetFill.setAnchorPoint(0, 0.5);
        this.targetFill.setPosition(-barSize.width / 2, 0);
        this.targetFillGraphics = this.targetFill.addComponent(cc.Graphics);
        this.targetFillGraphics.fillColor = new cc.Color(251, 191, 36);
        this.targetLabel = this.createLabelNode(barRoot, "\u76EE\u6807\uFF1A" + this.target, 14, new cc.Color(255, 255, 255));
        this.targetLabel.node.setPosition(0, -24);
    };
    Helloworld.prototype.createBoard = function () {
        var _this = this;
        var size = this.node.getContentSize();
        var topY = size.height / 2;
        var bottomY = -size.height / 2;
        this.boardRoot = new cc.Node('Board');
        this.boardRoot.parent = this.gameRoot;
        var headerY = topY - 70;
        var targetY = topY - 130;
        var footerY = bottomY + 80;
        var boardCenterY = (targetY + footerY) / 2 - 10;
        this.boardRoot.setPosition(0, boardCenterY);
        var cellSize = 52;
        var gap = 6;
        var boardSize = this.gridSize * cellSize + (this.gridSize - 1) * gap;
        this.boardPixelSize = boardSize;
        var startX = -boardSize / 2 + cellSize / 2;
        var startY = boardSize / 2 - cellSize / 2;
        var _loop_1 = function (r) {
            this_1.cellNodes[r] = [];
            this_1.cellLabels[r] = [];
            this_1.cellGraphics[r] = [];
            var _loop_2 = function (c) {
                var cell = new cc.Node("Cell-" + r + "-" + c);
                cell.parent = this_1.boardRoot;
                cell.setContentSize(cellSize, cellSize);
                cell.setPosition(startX + c * (cellSize + gap), startY - r * (cellSize + gap));
                cell.on(cc.Node.EventType.TOUCH_START, function (event) {
                    return _this.onCellTouchStart(r, c, event);
                });
                cell.on(cc.Node.EventType.TOUCH_MOVE, function (event) {
                    return _this.onCellTouchMove(r, c, event);
                });
                cell.on(cc.Node.EventType.TOUCH_END, function (event) {
                    return _this.onCellTouchEnd(r, c, event);
                });
                cell.on(cc.Node.EventType.TOUCH_CANCEL, function (event) {
                    return _this.onCellTouchEnd(r, c, event);
                });
                var graphics = cell.addComponent(cc.Graphics);
                graphics.lineWidth = 0;
                var label = cell.addComponent(cc.Label);
                label.string = '';
                label.fontSize = 24;
                label.lineHeight = 26;
                label.horizontalAlign = cc.Label.HorizontalAlign.CENTER;
                label.verticalAlign = cc.Label.VerticalAlign.CENTER;
                this_1.cellNodes[r][c] = cell;
                this_1.cellLabels[r][c] = label;
                this_1.cellGraphics[r][c] = graphics;
            };
            for (var c = 0; c < this_1.gridSize; c++) {
                _loop_2(c);
            }
        };
        var this_1 = this;
        for (var r = 0; r < this.gridSize; r++) {
            _loop_1(r);
        }
    };
    Helloworld.prototype.createFooter = function () {
        var _this = this;
        var size = this.node.getContentSize();
        var bottomY = -size.height / 2;
        var footer = new cc.Node('Footer');
        footer.parent = this.gameRoot;
        footer.setPosition(0, bottomY + 80);
        var powers = ['🚀', '💣', '🌈'];
        powers.forEach(function (emoji, index) {
            var btn = _this.createCircleButton(footer, 44, new cc.Color(255, 255, 255), emoji);
            btn.node.setPosition(-90 + index * 90, 0);
            btn.node.opacity = 200;
        });
    };
    Helloworld.prototype.createModal = function () {
        var _this = this;
        this.modalRoot = new cc.Node('Modal');
        this.modalRoot.parent = this.gameRoot;
        this.modalRoot.setContentSize(this.gameRoot.getContentSize());
        this.modalRoot.active = false;
        var overlay = this.createRectNode(this.modalRoot, this.gameRoot.getContentSize(), new cc.Color(0, 0, 0), 'Overlay');
        overlay.opacity = 160;
        this.modalRoot.addComponent(cc.BlockInputEvents);
        var panel = new cc.Node('Panel');
        panel.parent = this.modalRoot;
        panel.setContentSize(320, 300);
        panel.setPosition(0, 0);
        var panelBg = panel.addComponent(cc.Graphics);
        panelBg.fillColor = new cc.Color(255, 255, 255);
        panelBg.roundRect(-160, -150, 320, 300, 20);
        panelBg.fill();
        this.modalTitle = this.createLabelNode(panel, '通关成功！', 28, new cc.Color(236, 72, 153));
        this.modalTitle.node.setPosition(0, 80);
        this.modalScore = this.createLabelNode(panel, '最终得分：0', 18, new cc.Color(107, 114, 128));
        this.modalScore.node.setPosition(0, 40);
        var primary = this.createRectNode(panel, new cc.Size(220, 50), new cc.Color(244, 114, 182), 'PrimaryBtn');
        primary.setPosition(0, -20);
        primary.on(cc.Node.EventType.TOUCH_END, function () { return _this.onPrimaryAction(); });
        this.modalPrimaryLabel = this.createLabelNode(primary, '继续', 18, new cc.Color(255, 255, 255));
        this.modalPrimaryLabel.node.setPosition(0, 0);
        var secondary = this.createLabelNode(panel, '返回地图', 14, new cc.Color(156, 163, 175));
        secondary.node.setPosition(0, -80);
        secondary.node.on(cc.Node.EventType.TOUCH_END, function () { return _this.showMap(); });
    };
    Helloworld.prototype.startGame = function (level) {
        if (level)
            this.levelId = level;
        this.score = 0;
        this.moves = 25;
        this.rewardApplied = false;
        this.gameState = 'playing';
        this.target = 1000 + this.levelId * 500;
        this.updateHeader();
        this.updateTargetBar();
        this.createBoardData();
        this.renderBoard();
        this.homeRoot.active = false;
        this.mapRoot.active = false;
        this.profileRoot.active = false;
        this.gameRoot.active = true;
        this.modalRoot.active = false;
    };
    Helloworld.prototype.showHome = function () {
        this.homeRoot.active = true;
        this.mapRoot.active = false;
        this.profileRoot.active = false;
        this.gameRoot.active = false;
        this.gameState = 'home';
    };
    Helloworld.prototype.showMap = function () {
        this.homeRoot.active = false;
        this.mapRoot.active = true;
        this.profileRoot.active = false;
        this.gameRoot.active = false;
        this.updateUserUI();
        if (this.mapScrollView) {
            this.mapScrollView.stopAutoScroll();
            this.mapScrollView.scrollToTop(0.01);
        }
    };
    Helloworld.prototype.showProfile = function () {
        this.homeRoot.active = false;
        this.mapRoot.active = false;
        this.profileRoot.active = true;
        this.gameRoot.active = false;
        this.updateUserUI();
    };
    Helloworld.prototype.createBoardData = function () {
        var _this = this;
        this.grid = [];
        var _loop_3 = function (r) {
            var row = [];
            var _loop_4 = function (c) {
                var options = [];
                for (var i = 0; i < this_2.candyEmojis.length; i++) {
                    options.push(i);
                }
                if (c >= 2 && row[c - 1] === row[c - 2]) {
                    options = options.filter(function (t) { return t !== row[c - 1]; });
                }
                if (r >= 2 && this_2.grid[r - 1][c] === this_2.grid[r - 2][c]) {
                    options = options.filter(function (t) { return t !== _this.grid[r - 1][c]; });
                }
                row[c] = options[Math.floor(Math.random() * options.length)];
            };
            for (var c = 0; c < this_2.gridSize; c++) {
                _loop_4(c);
            }
            this_2.grid.push(row);
        };
        var this_2 = this;
        for (var r = 0; r < this.gridSize; r++) {
            _loop_3(r);
        }
    };
    Helloworld.prototype.renderBoard = function () {
        for (var r = 0; r < this.gridSize; r++) {
            for (var c = 0; c < this.gridSize; c++) {
                this.updateCell(r, c);
            }
        }
    };
    Helloworld.prototype.updateCell = function (r, c) {
        var type = this.grid[r][c];
        var node = this.cellNodes[r][c];
        var label = this.cellLabels[r][c];
        var graphics = this.cellGraphics[r][c];
        if (type < 0) {
            node.opacity = 0;
            label.string = '';
            return;
        }
        node.opacity = 255;
        label.string = this.candyEmojis[type];
        graphics.clear();
        graphics.fillColor = this.candyColors[type];
        graphics.roundRect(-26, -26, 52, 52, 12);
        graphics.fill();
    };
    Helloworld.prototype.updateHeader = function () {
        if (this.scoreLabel)
            this.scoreLabel.string = "" + this.score;
        if (this.movesLabel)
            this.movesLabel.string = "" + this.moves;
        if (this.targetLabel)
            this.targetLabel.string = "\u76EE\u6807\uFF1A" + this.target;
        if (this.levelLabel)
            this.levelLabel.string = "\u7B2C " + this.levelId + " \u5173";
    };
    Helloworld.prototype.updateTargetBar = function () {
        if (!this.targetFill)
            return;
        var barWidth = 360;
        var barHeight = 16;
        var pct = Math.min(1, this.score / this.target);
        var fillWidth = barWidth * pct;
        this.targetFillGraphics.clear();
        this.targetFillGraphics.fillColor = new cc.Color(251, 191, 36);
        this.targetFillGraphics.fillRect(0, -barHeight / 2, fillWidth, barHeight);
    };
    Helloworld.prototype.onCellClick = function (r, c) {
        return __awaiter(this, void 0, void 0, function () {
            var prev, rowDiff, colDiff;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (this.isProcessing || this.gameState !== 'playing')
                            return [2 /*return*/];
                        if (!this.selected) {
                            this.selected = { r: r, c: c };
                            this.highlightCell(r, c, true);
                            return [2 /*return*/];
                        }
                        prev = this.selected;
                        this.highlightCell(prev.r, prev.c, false);
                        this.selected = null;
                        rowDiff = Math.abs(prev.r - r);
                        colDiff = Math.abs(prev.c - c);
                        if (!((rowDiff === 1 && colDiff === 0) || (rowDiff === 0 && colDiff === 1))) {
                            return [2 /*return*/];
                        }
                        return [4 /*yield*/, this.swapAndResolve(prev, { r: r, c: c })];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    Helloworld.prototype.onCellTouchStart = function (r, c, event) {
        if (this.isProcessing || this.gameState !== 'playing')
            return;
        this.dragStartPos = event.getLocation();
        this.dragStartCell = { r: r, c: c };
        this.dragSwapped = false;
    };
    Helloworld.prototype.onCellTouchMove = function (r, c, event) {
        if (this.isProcessing || this.gameState !== 'playing')
            return;
        if (!this.dragStartPos || !this.dragStartCell || this.dragSwapped)
            return;
        var current = event.getLocation();
        var dx = current.x - this.dragStartPos.x;
        var dy = current.y - this.dragStartPos.y;
        var threshold = 18;
        if (Math.abs(dx) < threshold && Math.abs(dy) < threshold)
            return;
        var target = null;
        if (Math.abs(dx) > Math.abs(dy)) {
            var dir = dx > 0 ? 1 : -1;
            target = { r: this.dragStartCell.r, c: this.dragStartCell.c + dir };
        }
        else {
            var dir = dy > 0 ? -1 : 1;
            target = { r: this.dragStartCell.r + dir, c: this.dragStartCell.c };
        }
        if (target.r >= 0 &&
            target.r < this.gridSize &&
            target.c >= 0 &&
            target.c < this.gridSize) {
            this.dragSwapped = true;
            this.highlightCell(this.dragStartCell.r, this.dragStartCell.c, false);
            this.selected = null;
            this.swapAndResolve(this.dragStartCell, target);
        }
    };
    Helloworld.prototype.onCellTouchEnd = function (r, c, event) {
        if (this.isProcessing || this.gameState !== 'playing')
            return;
        if (this.dragSwapped) {
            this.dragStartPos = null;
            this.dragStartCell = null;
            return;
        }
        this.dragStartPos = null;
        this.dragStartCell = null;
        this.onCellClick(r, c);
    };
    Helloworld.prototype.highlightCell = function (r, c, active) {
        var node = this.cellNodes[r][c];
        node.scale = active ? 0.9 : 1;
    };
    Helloworld.prototype.swapAndResolve = function (a, b) {
        return __awaiter(this, void 0, void 0, function () {
            var matches;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.isProcessing = true;
                        this.swapTypes(a, b);
                        this.updateCell(a.r, a.c);
                        this.updateCell(b.r, b.c);
                        matches = this.findMatches();
                        this.moves -= 1;
                        this.updateHeader();
                        if (!(matches.length > 0)) return [3 /*break*/, 2];
                        return [4 /*yield*/, this.processMatches()];
                    case 1:
                        _a.sent();
                        return [3 /*break*/, 3];
                    case 2:
                        this.isProcessing = false;
                        _a.label = 3;
                    case 3:
                        this.checkGameOver();
                        return [2 /*return*/];
                }
            });
        });
    };
    Helloworld.prototype.swapTypes = function (a, b) {
        var temp = this.grid[a.r][a.c];
        this.grid[a.r][a.c] = this.grid[b.r][b.c];
        this.grid[b.r][b.c] = temp;
    };
    Helloworld.prototype.findMatches = function () {
        var _this = this;
        var matches = [];
        var marked = Array.from({ length: this.gridSize }, function () {
            return Array.from({ length: _this.gridSize }, function () { return false; });
        });
        for (var r = 0; r < this.gridSize; r++) {
            for (var c = 0; c < this.gridSize - 2; c++) {
                var t = this.grid[r][c];
                if (t >= 0 && t === this.grid[r][c + 1] && t === this.grid[r][c + 2]) {
                    for (var i = 0; i < 3; i++)
                        marked[r][c + i] = true;
                }
            }
        }
        for (var c = 0; c < this.gridSize; c++) {
            for (var r = 0; r < this.gridSize - 2; r++) {
                var t = this.grid[r][c];
                if (t >= 0 && t === this.grid[r + 1][c] && t === this.grid[r + 2][c]) {
                    for (var i = 0; i < 3; i++)
                        marked[r + i][c] = true;
                }
            }
        }
        for (var r = 0; r < this.gridSize; r++) {
            for (var c = 0; c < this.gridSize; c++) {
                if (marked[r][c])
                    matches.push({ r: r, c: c });
            }
        }
        return matches;
    };
    Helloworld.prototype.processMatches = function () {
        return __awaiter(this, void 0, void 0, function () {
            var combo, matches;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        combo = 1;
                        _a.label = 1;
                    case 1:
                        if (!true) return [3 /*break*/, 4];
                        matches = this.findMatches();
                        if (matches.length === 0)
                            return [3 /*break*/, 4];
                        this.score += matches.length * 10 * combo;
                        this.user.totalScore += matches.length * 10 * combo;
                        this.saveUser();
                        this.updateHeader();
                        this.updateTargetBar();
                        matches.forEach(function (pos) {
                            _this.grid[pos.r][pos.c] = -1;
                        });
                        this.renderBoard();
                        return [4 /*yield*/, this.wait(200)];
                    case 2:
                        _a.sent();
                        this.applyGravity();
                        this.fillEmpty();
                        this.renderBoard();
                        return [4 /*yield*/, this.wait(150)];
                    case 3:
                        _a.sent();
                        combo += 1;
                        return [3 /*break*/, 1];
                    case 4:
                        this.isProcessing = false;
                        return [2 /*return*/];
                }
            });
        });
    };
    Helloworld.prototype.applyGravity = function () {
        for (var c = 0; c < this.gridSize; c++) {
            var writeRow = this.gridSize - 1;
            for (var r = this.gridSize - 1; r >= 0; r--) {
                if (this.grid[r][c] >= 0) {
                    this.grid[writeRow][c] = this.grid[r][c];
                    if (writeRow !== r)
                        this.grid[r][c] = -1;
                    writeRow -= 1;
                }
            }
        }
    };
    Helloworld.prototype.fillEmpty = function () {
        for (var r = 0; r < this.gridSize; r++) {
            for (var c = 0; c < this.gridSize; c++) {
                if (this.grid[r][c] < 0) {
                    this.grid[r][c] = Math.floor(Math.random() * this.candyEmojis.length);
                }
            }
        }
    };
    Helloworld.prototype.checkGameOver = function () {
        if (this.moves > 0)
            return;
        if (this.score >= this.target) {
            this.gameState = 'won';
        }
        else {
            this.gameState = 'lost';
        }
        this.showModal();
    };
    Helloworld.prototype.showModal = function () {
        this.modalRoot.active = true;
        if (this.gameState === 'won') {
            this.modalTitle.string = '通关成功！';
            this.modalTitle.node.color = new cc.Color(236, 72, 153);
            this.modalPrimaryLabel.string = '继续';
            this.applyWinRewards();
        }
        else {
            this.modalTitle.string = '步数用尽';
            this.modalTitle.node.color = new cc.Color(107, 114, 128);
            this.modalPrimaryLabel.string = '重试';
        }
        this.modalScore.string = "\u6700\u7EC8\u5F97\u5206\uFF1A" + this.score;
    };
    Helloworld.prototype.onPrimaryAction = function () {
        if (this.gameState === 'won') {
            var nextLevel = Math.min(this.levelId + 1, this.totalLevels);
            this.startGame(nextLevel);
            return;
        }
        this.startGame();
    };
    Helloworld.prototype.applyWinRewards = function () {
        if (this.rewardApplied)
            return;
        this.rewardApplied = true;
        var starsEarned = this.score >= this.target * 1.5 ? 3 : this.score >= this.target * 1.2 ? 2 : 1;
        this.user.stars += starsEarned;
        this.user.totalScore += this.score;
        this.user.unlockedLevels = Math.max(this.user.unlockedLevels, this.levelId + 1);
        this.user.levelStars[this.levelId - 1] = Math.max(this.user.levelStars[this.levelId - 1], starsEarned);
        this.user.level = 1 + Math.floor(this.user.stars / 5);
        this.saveUser();
    };
    Helloworld.prototype.loadUser = function () {
        var raw = cc.sys.localStorage.getItem(this.storageKey);
        if (raw) {
            try {
                this.user = JSON.parse(raw);
                if (!this.user.levelStars || this.user.levelStars.length !== this.totalLevels) {
                    this.user.levelStars = Array.from({ length: this.totalLevels }, function () { return 0; });
                }
                return;
            }
            catch (err) {
                cc.warn('Failed to parse user data', err);
            }
        }
        this.user = {
            name: '糖果玩家',
            avatarIndex: 0,
            level: 1,
            stars: 0,
            totalScore: 0,
            unlockedLevels: 1,
            levelStars: Array.from({ length: this.totalLevels }, function () { return 0; }),
        };
        this.saveUser();
    };
    Helloworld.prototype.saveUser = function () {
        cc.sys.localStorage.setItem(this.storageKey, JSON.stringify(this.user));
    };
    Helloworld.prototype.resetUser = function () {
        cc.sys.localStorage.removeItem(this.storageKey);
        this.loadUser();
        this.levelId = 1;
        this.showHome();
    };
    Helloworld.prototype.updateUserUI = function () {
        if (this.mapUserName)
            this.mapUserName.string = this.user.name;
        if (this.mapUserLevel)
            this.mapUserLevel.string = "\u7B49\u7EA7 " + this.user.level;
        if (this.mapUserStars)
            this.mapUserStars.string = "\u2B50 " + this.user.stars;
        if (this.mapUserScore)
            this.mapUserScore.string = "\uD83C\uDF6D " + this.user.totalScore;
        this.updateAvatarDisplay();
        this.updateLevelButtons();
        if (this.profileName)
            this.profileName.string = this.user.name;
        if (this.profileLevel)
            this.profileLevel.string = "\u7CD6\u679C\u5927\u5E08 Lv." + this.user.level;
        if (this.profileStars)
            this.profileStars.string = "\u2B50 " + this.user.stars;
        if (this.profileScore)
            this.profileScore.string = "" + this.user.totalScore;
        if (this.profileLevels)
            this.profileLevels.string = "" + Math.max(0, this.user.unlockedLevels - 1);
    };
    Helloworld.prototype.handleAvatarTap = function () {
        this.requestWeChatProfile();
        this.showProfile();
    };
    Helloworld.prototype.handlePlay = function () {
        var _this = this;
        if (typeof wx !== 'undefined' && typeof wx.login === 'function') {
            wx.login({
                success: function () { return _this.showMap(); },
                fail: function () { return _this.showMap(); },
            });
            return;
        }
        this.showMap();
    };
    Helloworld.prototype.updateAvatarDisplay = function () {
        var _this = this;
        var fallbackEmoji = this.avatarEmojis[this.user.avatarIndex];
        if (this.mapAvatarLabel)
            this.mapAvatarLabel.string = fallbackEmoji;
        if (this.user.avatarUrl) {
            this.loadRemoteAvatar(this.user.avatarUrl, function (spriteFrame) {
                if (_this.mapAvatarSprite) {
                    _this.mapAvatarSprite.spriteFrame = spriteFrame;
                    _this.mapAvatarLabel.node.opacity = 0;
                }
                if (_this.profileAvatarSprite) {
                    _this.profileAvatarSprite.spriteFrame = spriteFrame;
                }
            });
        }
        else {
            if (this.mapAvatarLabel)
                this.mapAvatarLabel.node.opacity = 255;
        }
    };
    Helloworld.prototype.requestWeChatProfile = function () {
        var _this = this;
        if (typeof wx === 'undefined')
            return;
        if (typeof wx.login !== 'function')
            return;
        wx.login({
            success: function () {
                if (typeof wx.getUserProfile === 'function') {
                    wx.getUserProfile({
                        desc: '获取你的头像和昵称用于展示',
                        success: function (res) {
                            var info = res.userInfo || {};
                            if (info.nickName)
                                _this.user.name = info.nickName;
                            if (info.avatarUrl)
                                _this.user.avatarUrl = info.avatarUrl;
                            _this.saveUser();
                            _this.updateUserUI();
                        },
                        fail: function () {
                            // User declined or not supported.
                        },
                    });
                    return;
                }
                if (typeof wx.getUserInfo === 'function') {
                    wx.getUserInfo({
                        withCredentials: false,
                        success: function (res) {
                            var info = res.userInfo || {};
                            if (info.nickName)
                                _this.user.name = info.nickName;
                            if (info.avatarUrl)
                                _this.user.avatarUrl = info.avatarUrl;
                            _this.saveUser();
                            _this.updateUserUI();
                        },
                        fail: function () {
                            // User declined or not supported.
                        },
                    });
                }
            },
            fail: function () {
                // login failed
            },
        });
    };
    Helloworld.prototype.loadRemoteAvatar = function (url, onComplete) {
        cc.loader.load({ url: url, type: 'png' }, function (err, texture) {
            if (err || !texture)
                return;
            var frame = new cc.SpriteFrame(texture);
            onComplete(frame);
        });
    };
    Helloworld.prototype.getTopInset = function () {
        if (typeof wx === 'undefined')
            return 0;
        try {
            if (typeof wx.getMenuButtonBoundingClientRect !== 'function')
                return 0;
            if (typeof wx.getSystemInfoSync !== 'function')
                return 0;
            var rect = wx.getMenuButtonBoundingClientRect();
            var frame = cc.view.getFrameSize();
            var scale = frame.height > 0 ? this.node.getContentSize().height / frame.height : 1;
            var insetPx = Math.max(0, rect.bottom + 8);
            return insetPx * scale;
        }
        catch (err) {
            return 0;
        }
    };
    Helloworld.prototype.updateLevelButtons = function () {
        for (var i = 0; i < this.totalLevels; i++) {
            var node = this.levelButtons[i];
            var label = this.levelButtonLabels[i];
            var starsLabel = this.levelStarsLabels[i];
            if (!node || !label)
                continue;
            var level = i + 1;
            var unlocked = level <= this.user.unlockedLevels;
            node.opacity = unlocked ? 255 : 120;
            label.node.color = unlocked ? new cc.Color(255, 255, 255) : new cc.Color(107, 114, 128);
            if (starsLabel) {
                var starCount = this.user.levelStars[i] || 0;
                starsLabel.string = starCount > 0 ? '⭐'.repeat(starCount) : '';
            }
        }
    };
    Helloworld.prototype.wait = function (ms) {
        var _this = this;
        return new Promise(function (resolve) {
            _this.scheduleOnce(function () { return resolve(); }, ms / 1000);
        });
    };
    Helloworld.prototype.createRectNode = function (parent, size, color, name) {
        var node = new cc.Node(name);
        node.parent = parent;
        node.setContentSize(size);
        var graphics = node.addComponent(cc.Graphics);
        graphics.fillColor = color;
        graphics.fillRect(-size.width / 2, -size.height / 2, size.width, size.height);
        return node;
    };
    Helloworld.prototype.createLabelNode = function (parent, text, fontSize, color) {
        var node = new cc.Node('Label');
        node.parent = parent;
        var label = node.addComponent(cc.Label);
        label.string = text;
        label.fontSize = fontSize;
        label.lineHeight = Math.round(fontSize * 1.2);
        label.horizontalAlign = cc.Label.HorizontalAlign.CENTER;
        label.verticalAlign = cc.Label.VerticalAlign.CENTER;
        label.node.color = color;
        return label;
    };
    Helloworld.prototype.createCircleButton = function (parent, diameter, color, text) {
        var node = new cc.Node('CircleButton');
        node.parent = parent;
        node.setContentSize(diameter, diameter);
        var graphics = node.addComponent(cc.Graphics);
        graphics.fillColor = color;
        graphics.circle(0, 0, diameter / 2);
        graphics.fill();
        var label = this.createLabelNode(node, text, 20, new cc.Color(255, 255, 255));
        label.node.setPosition(0, 0);
        return { node: node, label: label };
    };
    Helloworld.prototype.createMapUI = function () {
        var _this = this;
        var size = this.node.getContentSize();
        var topY = size.height / 2 - this.topInset;
        var bottomY = -size.height / 2;
        var edgeX = size.width / 2 - 90;
        this.mapRoot = new cc.Node('MapRoot');
        this.mapRoot.setContentSize(size);
        this.mapRoot.parent = this.node;
        var bg = this.createRectNode(this.mapRoot, size, new cc.Color(191, 219, 254), 'MapBg');
        bg.opacity = 240;
        var bgGlow = this.createRectNode(this.mapRoot, size, new cc.Color(253, 186, 230), 'MapBgGlow');
        bgGlow.opacity = 70;
        var header = new cc.Node('MapHeader');
        header.parent = this.mapRoot;
        header.setPosition(0, topY - 60);
        var avatarNode = this.createCircleButton(header, 52, new cc.Color(255, 255, 255), '');
        avatarNode.node.setPosition(-edgeX, 0);
        avatarNode.label.fontSize = 22;
        avatarNode.label.node.color = new cc.Color(236, 72, 153);
        this.mapAvatarLabel = avatarNode.label;
        avatarNode.node.on(cc.Node.EventType.TOUCH_END, function () { return _this.handleAvatarTap(); });
        this.mapAvatarFallback = avatarNode.node;
        this.mapAvatarSprite = avatarNode.node.addComponent(cc.Sprite);
        this.mapUserLevel = this.createLabelNode(header, '等级 1', 14, new cc.Color(255, 255, 255));
        this.mapUserLevel.node.setPosition(-edgeX + 60, 10);
        this.mapUserName = this.createLabelNode(header, '糖果玩家', 16, new cc.Color(255, 255, 255));
        this.mapUserName.node.setPosition(-edgeX + 60, -12);
        this.mapUserStars = this.createLabelNode(header, '⭐ 0', 14, new cc.Color(255, 255, 255));
        this.mapUserStars.node.setPosition(edgeX - 10, 12);
        this.mapUserScore = this.createLabelNode(header, '🍭 0', 14, new cc.Color(255, 255, 255));
        this.mapUserScore.node.setPosition(edgeX - 10, -12);
        var profileBtn = this.createRectNode(this.mapRoot, new cc.Size(88, 32), new cc.Color(255, 255, 255), 'ProfileBtn');
        profileBtn.setPosition(edgeX, topY - 60);
        profileBtn.opacity = 200;
        profileBtn.on(cc.Node.EventType.TOUCH_END, function () { return _this.showProfile(); });
        var profileLabel = this.createLabelNode(profileBtn, '个人中心', 12, new cc.Color(236, 72, 153));
        profileLabel.node.setPosition(0, 0);
        var scrollRoot = new cc.Node('MapScroll');
        scrollRoot.parent = this.mapRoot;
        var footerY = bottomY + 60;
        var headerY = topY - 60;
        var scrollHeight = Math.max(300, headerY - footerY - 40);
        scrollRoot.setContentSize(size.width, scrollHeight);
        scrollRoot.setPosition(0, footerY + scrollHeight / 2 + 10);
        var scrollMask = scrollRoot.addComponent(cc.Mask);
        scrollMask.type = cc.Mask.Type.RECT;
        this.mapScrollView = scrollRoot.addComponent(cc.ScrollView);
        this.mapScrollView.horizontal = false;
        this.mapScrollView.vertical = true;
        this.mapScrollView.inertia = true;
        this.mapScrollView.brake = 0.5;
        this.mapScrollContent = new cc.Node('MapContent');
        this.mapScrollContent.parent = scrollRoot;
        this.mapScrollContent.setAnchorPoint(0.5, 1);
        var contentHeight = 1400;
        this.mapScrollContent.setContentSize(size.width, contentHeight);
        this.mapScrollContent.setPosition(0, scrollRoot.height / 2);
        this.mapScrollView.content = this.mapScrollContent;
        var path = this.mapScrollContent.addComponent(cc.Graphics);
        path.strokeColor = new cc.Color(255, 255, 255);
        path.lineWidth = 8;
        path.lineCap = cc.Graphics.LineCap.ROUND;
        var levelRoot = new cc.Node('LevelRoot');
        levelRoot.parent = this.mapScrollContent;
        levelRoot.setPosition(0, -80);
        var spacingY = 120;
        var _loop_5 = function (i) {
            var waveOffset = Math.sin(i * 0.8) * 180;
            var y = -i * spacingY;
            if (i === 0) {
                path.moveTo(waveOffset, y);
            }
            else {
                path.lineTo(waveOffset, y);
            }
            var btn = this_3.createCircleButton(levelRoot, 66, new cc.Color(244, 114, 182), "" + (i + 1));
            var node = btn.node;
            node.setPosition(waveOffset, y);
            node.on(cc.Node.EventType.TOUCH_END, function () {
                if (i + 1 <= _this.user.unlockedLevels) {
                    _this.startGame(i + 1);
                }
            });
            this_3.levelButtons[i] = node;
            this_3.levelButtonLabels[i] = btn.label;
            var starsLabel = this_3.createLabelNode(node, '', 12, new cc.Color(255, 255, 255));
            starsLabel.node.setPosition(0, -30);
            this_3.levelStarsLabels[i] = starsLabel;
            var ring = node.addComponent(cc.Graphics);
            ring.lineWidth = 4;
            ring.strokeColor = new cc.Color(255, 255, 255);
            ring.circle(0, 0, 33);
            ring.stroke();
        };
        var this_3 = this;
        for (var i = 0; i < this.totalLevels; i++) {
            _loop_5(i);
        }
        path.stroke();
        var backBtn = this.createRectNode(this.mapRoot, new cc.Size(120, 36), new cc.Color(255, 255, 255), 'BackBtn');
        backBtn.setPosition(-edgeX, topY - 110);
        backBtn.opacity = 180;
        backBtn.on(cc.Node.EventType.TOUCH_END, function () { return _this.showHome(); });
        var backLabel = this.createLabelNode(backBtn, '返回', 12, new cc.Color(107, 114, 128));
        backLabel.node.setPosition(0, 0);
        var footer = this.createRectNode(this.mapRoot, new cc.Size(220, 50), new cc.Color(255, 255, 255), 'MapFooter');
        footer.setPosition(0, bottomY + 40);
        footer.opacity = 220;
        var footerLabel = this.createLabelNode(footer, '糖果谷', 18, new cc.Color(236, 72, 153));
        footerLabel.node.setPosition(0, 0);
    };
    Helloworld.prototype.createProfileUI = function () {
        var _this = this;
        var size = this.node.getContentSize();
        var topY = size.height / 2 - this.topInset;
        var bottomY = -size.height / 2;
        var edgeX = size.width / 2 - 90;
        this.profileRoot = new cc.Node('ProfileRoot');
        this.profileRoot.setContentSize(size);
        this.profileRoot.parent = this.node;
        var bg = this.createRectNode(this.profileRoot, size, new cc.Color(244, 114, 182), 'ProfileBg');
        bg.opacity = 235;
        var card = new cc.Node('ProfileCard');
        card.parent = this.profileRoot;
        var cardWidth = Math.min(360, size.width - 80);
        var cardHeight = Math.min(420, size.height - 160);
        card.setContentSize(cardWidth, cardHeight);
        card.setPosition(0, 0);
        var cardBg = card.addComponent(cc.Graphics);
        cardBg.fillColor = new cc.Color(255, 255, 255);
        cardBg.roundRect(-cardWidth / 2, -cardHeight / 2, cardWidth, cardHeight, 24);
        cardBg.fill();
        var avatarWrap = new cc.Node('ProfileAvatar');
        avatarWrap.parent = card;
        avatarWrap.setContentSize(96, 96);
        avatarWrap.setPosition(0, cardHeight / 2 - 80);
        var avatarBg = avatarWrap.addComponent(cc.Graphics);
        avatarBg.fillColor = new cc.Color(255, 255, 255);
        avatarBg.circle(0, 0, 48);
        avatarBg.fill();
        this.profileAvatarFallback = avatarWrap;
        this.profileAvatarSprite = avatarWrap.addComponent(cc.Sprite);
        this.profileName = this.createLabelNode(card, '糖果玩家', 22, new cc.Color(31, 41, 55));
        this.profileName.node.setPosition(0, cardHeight / 2 - 140);
        this.profileLevel = this.createLabelNode(card, '糖果大师 Lv.1', 14, new cc.Color(236, 72, 153));
        this.profileLevel.node.setPosition(0, cardHeight / 2 - 170);
        this.profileScore = this.createLabelNode(card, '0', 20, new cc.Color(236, 72, 153));
        this.profileScore.node.setPosition(-90, 10);
        this.profileStars = this.createLabelNode(card, '⭐ 0', 20, new cc.Color(59, 130, 246));
        this.profileStars.node.setPosition(90, 10);
        var scoreCaption = this.createLabelNode(card, '总积分', 12, new cc.Color(107, 114, 128));
        scoreCaption.node.setPosition(-90, -14);
        var starsCaption = this.createLabelNode(card, '星星', 12, new cc.Color(107, 114, 128));
        starsCaption.node.setPosition(90, -14);
        this.profileLevels = this.createLabelNode(card, '0', 20, new cc.Color(139, 92, 246));
        this.profileLevels.node.setPosition(0, -50);
        var levelsCaption = this.createLabelNode(card, '已通关', 12, new cc.Color(107, 114, 128));
        levelsCaption.node.setPosition(0, -75);
        var resetBtn = this.createRectNode(card, new cc.Size(180, 44), new cc.Color(248, 113, 113), 'ResetBtn');
        resetBtn.setPosition(0, -cardHeight / 2 + 60);
        resetBtn.on(cc.Node.EventType.TOUCH_END, function () { return _this.resetUser(); });
        var resetLabel = this.createLabelNode(resetBtn, '重置进度', 14, new cc.Color(255, 255, 255));
        resetLabel.node.setPosition(0, 0);
        var backBtn = this.createRectNode(this.profileRoot, new cc.Size(120, 36), new cc.Color(255, 255, 255), 'BackBtn');
        backBtn.setPosition(-edgeX, topY - 60);
        backBtn.opacity = 180;
        backBtn.on(cc.Node.EventType.TOUCH_END, function () { return _this.showMap(); });
        var backLabel = this.createLabelNode(backBtn, '返回', 12, new cc.Color(107, 114, 128));
        backLabel.node.setPosition(0, 0);
    };
    __decorate([
        property(cc.Label)
    ], Helloworld.prototype, "label", void 0);
    __decorate([
        property
    ], Helloworld.prototype, "levelId", void 0);
    Helloworld = __decorate([
        ccclass
    ], Helloworld);
    return Helloworld;
}(cc.Component));
exports.default = Helloworld;

cc._RF.pop();