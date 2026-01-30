
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/__qc_index__.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}
require('./assets/Script/Helloworld');

                    }
                    if (nodeEnv) {
                        __define(__module.exports, __require, __module);
                    }
                    else {
                        __quick_compile_project__.registerModuleFunc(__filename, function () {
                            __define(__module.exports, __require, __module);
                        });
                    }
                })();
//------QC-SOURCE-SPLIT------

                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/Script/Helloworld.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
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
                    }
                    if (nodeEnv) {
                        __define(__module.exports, __require, __module);
                    }
                    else {
                        __quick_compile_project__.registerModuleFunc(__filename, function () {
                            __define(__module.exports, __require, __module);
                        });
                    }
                })();
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0cy9TY3JpcHQvSGVsbG93b3JsZC50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBTSxJQUFBLEtBQXdCLEVBQUUsQ0FBQyxVQUFVLEVBQW5DLE9BQU8sYUFBQSxFQUFFLFFBQVEsY0FBa0IsQ0FBQztBQWdCNUM7SUFBd0MsOEJBQVk7SUFBcEQ7UUFBQSxxRUFtaUNDO1FBamlDRyxXQUFLLEdBQWEsSUFBSSxDQUFDO1FBR3ZCLGFBQU8sR0FBVyxDQUFDLENBQUM7UUFFSCxjQUFRLEdBQUcsQ0FBQyxDQUFDO1FBQ2IsaUJBQVcsR0FBRyxFQUFFLENBQUM7UUFDakIsZ0JBQVUsR0FBRyxtQkFBbUIsQ0FBQztRQUNqQyxrQkFBWSxHQUFHLENBQUMsSUFBSSxFQUFFLElBQUksRUFBRSxJQUFJLEVBQUUsSUFBSSxFQUFFLElBQUksRUFBRSxJQUFJLENBQUMsQ0FBQztRQUNwRCxpQkFBVyxHQUFHLENBQUMsSUFBSSxFQUFFLElBQUksRUFBRSxJQUFJLEVBQUUsSUFBSSxFQUFFLElBQUksRUFBRSxJQUFJLENBQUMsQ0FBQztRQUNuRCxpQkFBVyxHQUFHO1lBQzNCLElBQUksRUFBRSxDQUFDLEtBQUssQ0FBQyxHQUFHLEVBQUUsR0FBRyxFQUFFLEdBQUcsQ0FBQztZQUMzQixJQUFJLEVBQUUsQ0FBQyxLQUFLLENBQUMsR0FBRyxFQUFFLEdBQUcsRUFBRSxFQUFFLENBQUM7WUFDMUIsSUFBSSxFQUFFLENBQUMsS0FBSyxDQUFDLEdBQUcsRUFBRSxHQUFHLEVBQUUsR0FBRyxDQUFDO1lBQzNCLElBQUksRUFBRSxDQUFDLEtBQUssQ0FBQyxHQUFHLEVBQUUsR0FBRyxFQUFFLEdBQUcsQ0FBQztZQUMzQixJQUFJLEVBQUUsQ0FBQyxLQUFLLENBQUMsRUFBRSxFQUFFLEdBQUcsRUFBRSxHQUFHLENBQUM7WUFDMUIsSUFBSSxFQUFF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QUFXLENBQUMsQ0FBQyxLQUFLLEdBQUcsRUFBRSxFQUFFLENBQUMsRUFBRSxDQUFDLENBQUM7UUFFcEQsSUFBSSxDQUFDLFlBQVksR0FBRyxJQUFJLENBQUMsZUFBZSxDQUFDLE1BQU0sRUFBRSxLQUFLLEVBQUUsRUFBRSxFQUFFLElBQUksRUFBRSxDQUFDLEtBQUssQ0FBQyxHQUFHLEVBQUUsR0FBRyxFQUFFLEdBQUcsQ0FBQyxDQUFDLENBQUM7UUFDekYsSUFBSSxDQUFDLFlBQVksQ0FBQyxJQUFJLENBQUMsV0FBVyxDQUFDLEtBQUssR0FBRyxFQUFFLEVBQUUsRUFBRSxDQUFDLENBQUM7UUFDbkQsSUFBSSxDQUFDLFlBQVksR0FBRyxJQUFJLENBQUMsZUFBZSxDQUFDLE1BQU0sRUFBRSxNQUFNLEVBQUUsRUFBRSxFQUFFLElBQUksRUFBRSxDQUFDLEtBQUssQ0FBQyxHQUFHLEVBQUUsR0FBRyxFQUFFLEdBQUcsQ0FBQyxDQUFDLENBQUM7UUFDMUYsSUFBSSxDQUFDLFlBQVksQ0FBQyxJQUFJLENBQUMsV0FBVyxDQUFDLEtBQUssR0FBRyxFQUFFLEVBQUUsQ0FBQyxFQUFFLENBQUMsQ0FBQztRQUVwRCxJQUFNLFVBQVUsR0FBRyxJQUFJLENBQUMsY0FBYyxDQUFDLElBQUksQ0FBQyxPQUFPLEVBQUUsSUFBSSxFQUFFLENBQUMsSUFBSSxDQUFDLEVBQUUsRUFBRSxFQUFFLENBQUMsRUFBRSxJQUFJLEVBQUUsQ0FBQyxLQUFLLENBQUMsR0FBRyxFQUFFLEdBQUcsRUFBRSxHQUFHLENBQUMsRUFBRSxZQUFZLENBQUMsQ0FBQztRQUNySCxVQUFVLENBQUMsV0FBVyxDQUFDLEtBQUssRUFBRSxJQUFJLEdBQUcsRUFBRSxDQUFDLENBQUM7UUFDekMsVUFBVSxDQUFDLE9BQU8sR0FBRyxHQUFHLENBQUM7UUFDekIsVUFBVSxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUMsSUFBSSxDQUFDLFNBQVMsQ0FBQyxTQUFTLEVBQUUsY0FBTSxPQUFBLEtBQUksQ0FBQyxXQUFXLEVBQUUsRUFBbEIsQ0FBa0IsQ0FBQyxDQUFDO1FBQ3JFLElBQU0sWUFBWSxHQUFHLElBQUksQ0FBQyxlQUFlLENBQUMsVUFBVSxFQUFFLE1BQU0sRUFBRSxFQUFFLEVBQUUsSUFBSSxFQUFFLENBQUMsS0FBSyxDQUFDLEdBQUcsRUFBRSxFQUFFLEVBQUUsR0FBRyxDQUFDLENBQUMsQ0FBQztRQUM5RixZQUFZLENBQUMsSUFBSSxDQUFDLFdBQVcsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxDQUFDLENBQUM7UUFFcEMsSUFBTSxVQUFVLEdBQUcsSUFBSSxFQUFFLENBQUMsSUFBSSxDQUFDLFdBQVcsQ0FBQyxDQUFDO1FBQzVDLFVBQVUsQ0FBQyxNQUFNLEdBQUcsSUFBSSxDQUFDLE9BQU8sQ0FBQztRQUNqQyxJQUFNLE9BQU8sR0FBRyxPQUFPLEdBQUcsRUFBRSxDQUFDO1FBQzdCLElBQU0sT0FBTyxHQUFHLElBQUksR0FBRyxFQUFFLENBQUM7UUFDMUIsSUFBTSxZQUFZLEdBQUcsSUFBSSxDQUFDLEdBQUcsQ0FBQyxHQUFHLEVBQUUsT0FBTyxHQUFHLE9BQU8sR0FBRyxFQUFFLENBQUMsQ0FBQztRQUMzRCxVQUFVLENBQUMsY0FBYyxDQUFDLElBQUksQ0FBQyxLQUFLLEVBQUUsWUFBWSxDQUFDLENBQUM7UUFDcEQsVUFBVSxDQUFDLFdBQVcsQ0FBQyxDQUFDLEVBQUUsT0FBTyxHQUFHLFlBQVksR0FBRyxDQUFDLEdBQUcsRUFBRSxDQUFDLENBQUM7UUFDM0QsSUFBTSxVQUFVLEdBQUcsVUFBVSxDQUFDLFlBQVksQ0FBQyxFQUFFLENBQUMsSUFBSSxDQUFDLENBQUM7UUFDcEQsVUFBVSxDQUFDLElBQUksR0FBRyxFQUFFLENBQUMsSUFBSSxDQUFDLElBQUksQ0FBQyxJQUFJLENBQUM7UUFFcEMsSUFBSSxDQUFDLGFBQWEsR0FBRyxVQUFVLENBQUMsWUFBWSxDQUFDLEVBQUUsQ0FBQyxVQUFVLENBQUMsQ0FBQztRQUM1RCxJQUFJLENBQUMsYUFBYSxDQUFDLFVBQVUsR0FBRyxLQUFLLENBQUM7UUFDdEMsSUFBSSxDQUFDLGFBQWEsQ0FBQyxRQUFRLEdBQUcsSUFBSSxDQUFDO1FBQ25DLElBQUksQ0FBQyxhQUFhLENBQUMsT0FBTyxHQUFHLElBQUksQ0FBQztRQUNsQyxJQUFJLENBQUMsYUFBYSxDQUFDLEtBQUssR0FBRyxHQUFHLENBQUM7UUFFL0IsSUFBSSxDQUFDLGdCQUFnQixHQUFHLElBQUksRUFBRSxDQUFDLElBQUksQ0FBQyxZQUFZLENBQUMsQ0FBQztRQUNsRCxJQUFJLENBQUMsZ0JBQWdCLENBQUMsTUFBTSxHQUFHLFVBQVUsQ0FBQztRQUMxQyxJQUFJLENBQUMsZ0JBQWdCLENBQUMsY0FBYyxDQUFDLEdBQUcsRUFBRSxDQUFDLENBQUMsQ0FBQztRQUM3QyxJQUFNLGFBQWEsR0FBRyxJQUFJLENBQUM7UUFDM0IsSUFBSSxDQUFDLGdCQUFnQixDQUFDLGNBQWMsQ0FBQyxJQUFJLENBQUMsS0FBSyxFQUFFLGFBQWEsQ0FBQyxDQUFDO1FBQ2hFLElBQUksQ0FBQyxnQkFBZ0IsQ0FBQyxXQUFXLENBQUMsQ0FBQyxFQUFFLFVBQVUsQ0FBQyxNQUFNLEdBQUcsQ0FBQyxDQUFDLENBQUM7UUFDNUQsSUFBSSxDQUFDLGFBQWEsQ0FBQyxPQUFPLEdBQUcsSUFBSSxDQUFDLGdCQUFnQixDQUFDO1FBRW5ELElBQU0sSUFBSSxHQUFHLElBQUksQ0FBQyxnQkFBZ0IsQ0FBQyxZQUFZLENBQUMsRUFBRSxDQUFDLFFBQVEsQ0FBQyxDQUFDO1FBQzdELElBQUksQ0FBQyxXQUFXLEdBQUcsSUFBSSxFQUFFLENBQUMsS0FBSyxDQUFDLEdBQUcsRUFBRSxHQUFHLEVBQUUsR0FBRyxDQUFDLENBQUM7UUFDL0MsSUFBSSxDQUFDLFNBQVMsR0FBRyxDQUFDLENBQUM7UUFDbkIsSUFBSSxDQUFDLE9BQU8sR0FBRyxFQUFFLENBQUMsUUFBUSxDQUFDLE9BQU8sQ0FBQyxLQUFLLENBQUM7UUFFekMsSUFBTSxTQUFTLEdBQUcsSUFBSSxFQUFFLENBQUMsSUFBSSxDQUFDLFdBQVcsQ0FBQyxDQUFDO1FBQzNDLFNBQVMsQ0FBQyxNQUFNLEdBQUcsSUFBSSxDQUFDLGdCQUFnQixDQUFDO1FBQ3pDLFNBQVMsQ0FBQyxXQUFXLENBQUMsQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLENBQUM7UUFFOUIsSUFBTSxRQUFRLEdBQUcsR0FBRyxDQUFDO2dDQUNaLENBQUM7WUFDTixJQUFNLFVBQVUsR0FBRyxJQUFJLENBQUMsR0FBRyxDQUFDLENBQUMsR0FBRyxHQUFHLENBQUMsR0FBRyxHQUFHLENBQUM7WUFDM0MsSUFBTSxDQUFDLEdBQUcsQ0FBQyxDQUFDLEdBQUcsUUFBUSxDQUFDO1lBQ3hCLElBQUksQ0FBQyxLQUFLLENBQUMsRUFBRTtnQkFDVCxJQUFJLENBQUMsTUFBTSxDQUFDLFVBQVUsRUFBRSxDQUFDLENBQUMsQ0FBQzthQUM5QjtpQkFBTTtnQkFDSCxJQUFJLENBQUMsTUFBTSxDQUFDLFVBQVUsRUFBRSxDQUFDLENBQUMsQ0FBQzthQUM5QjtZQUNELElBQU0sR0FBRyxHQUFHLE9BQUssa0JBQWtCLENBQUMsU0FBUyxFQUFFLEVBQUUsRUFBRSxJQUFJLEVBQUUsQ0FBQyxLQUFLLENBQUMsR0FBRyxFQUFFLEdBQUcsRUFBRSxHQUFHLENBQUMsRUFBRSxNQUFHLENBQUMsR0FBRyxDQUFDLENBQUUsQ0FBQyxDQUFDO1lBQzVGLElBQU0sSUFBSSxHQUFHLEdBQUcsQ0FBQyxJQUFJLENBQUM7WUFDdEIsSUFBSSxDQUFDLFdBQVcsQ0FBQyxVQUFVLEVBQUUsQ0FBQyxDQUFDLENBQUM7WUFDaEMsSUFBSSxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUMsSUFBSSxDQUFDLFNBQVMsQ0FBQyxTQUFTLEVBQUU7Z0JBQ2pDLElBQUksQ0FBQyxHQUFHLENBQUMsSUFBSSxLQUFJLENBQUMsSUFBSSxDQUFDLGNBQWMsRUFBRTtvQkFDbkMsS0FBSSxDQUFDLFNBQVMsQ0FBQyxDQUFDLEdBQUcsQ0FBQyxDQUFDLENBQUM7aUJBQ3pCO1lBQ0wsQ0FBQyxDQUFDLENBQUM7WUFDSCxPQUFLLFlBQVksQ0FBQyxDQUFDLENBQUMsR0FBRyxJQUFJLENBQUM7WUFDNUIsT0FBSyxpQkFBaUIsQ0FBQyxDQUFDLENBQUMsR0FBRyxHQUFHLENBQUMsS0FBSyxDQUFDO1lBQ3RDLElBQU0sVUFBVSxHQUFHLE9BQUssZUFBZSxDQUFDLElBQUksRUFBRSxFQUFFLEVBQUUsRUFBRSxFQUFFLElBQUksRUFBRSxDQUFDLEtBQUssQ0FBQyxHQUFHLEVBQUUsR0FBRyxFQUFFLEdBQUcsQ0FBQyxDQUFDLENBQUM7WUFDbkYsVUFBVSxDQUFDLElBQUksQ0FBQyxXQUFXLENBQUMsQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLENBQUM7WUFDcEMsT0FBSyxnQkFBZ0IsQ0FBQyxDQUFDLENBQUMsR0FBRyxVQUFVLENBQUM7WUFFdEMsSUFBTSxJQUFJLEdBQUcsSUFBSSxDQUFDLFlBQVksQ0FBQyxFQUFFLENBQUMsUUFBUSxDQUFDLENBQUM7WUFDNUMsSUFBSSxDQUFDLFNBQVMsR0FBRyxDQUFDLENBQUM7WUFDbkIsSUFBSSxDQUFDLFdBQVcsR0FBRyxJQUFJLEVBQUUsQ0FBQyxLQUFLLENBQUMsR0FBRyxFQUFFLEdBQUcsRUFBRSxHQUFHLENBQUMsQ0FBQztZQUMvQyxJQUFJLENBQUMsTUFBTSxDQUFDLENBQUMsRUFBRSxDQUFDLEVBQUUsRUFBRSxDQUFDLENBQUM7WUFDdEIsSUFBSSxDQUFDLE1BQU0sRUFBRSxDQUFDOzs7UUExQmxCLEtBQUssSUFBSSxDQUFDLEdBQUcsQ0FBQyxFQUFFLENBQUMsR0FBRyxJQUFJLENBQUMsV0FBVyxFQUFFLENBQUMsRUFBRTtvQkFBaEMsQ0FBQztTQTJCVDtRQUNELElBQUksQ0FBQyxNQUFNLEVBQUUsQ0FBQztRQUVkLElBQU0sT0FBTyxHQUFHLElBQUksQ0FBQyxjQUFjLENBQUMsSUFBSSxDQUFDLE9BQU8sRUFBRSxJQUFJLEVBQUUsQ0FBQyxJQUFJLENBQUMsR0FBRyxFQUFFLEVBQUUsQ0FBQyxFQUFFLElBQUksRUFBRSxDQUFDLEtBQUssQ0FBQyxHQUFHLEVBQUUsR0FBRyxFQUFFLEdBQUcsQ0FBQyxFQUFFLFNBQVMsQ0FBQyxDQUFDO1FBQ2hILE9BQU8sQ0FBQyxXQUFXLENBQUMsQ0FBQyxLQUFLLEVBQUUsSUFBSSxHQUFHLEdBQUcsQ0FBQyxDQUFDO1FBQ3hDLE9BQU8sQ0FBQyxPQUFPLEdBQUcsR0FBRyxDQUFDO1FBQ3RCLE9BQU8sQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLElBQUksQ0FBQyxTQUFTLENBQUMsU0FBUyxFQUFFLGNBQU0sT0FBQSxLQUFJLENBQUMsUUFBUSxFQUFFLEVBQWYsQ0FBZSxDQUFDLENBQUM7UUFDL0QsSUFBTSxTQUFTLEdBQUcsSUFBSSxDQUFDLGVBQWUsQ0FBQyxPQUFPLEVBQUUsSUFBSSxFQUFFLEVBQUUsRUFBRSxJQUFJLEVBQUUsQ0FBQyxLQUFLLENBQUMsR0FBRyxFQUFFLEdBQUcsRUFBRSxHQUFHLENBQUMsQ0FBQyxDQUFDO1FBQ3ZGLFNBQVMsQ0FBQyxJQUFJLENBQUMsV0FBVyxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQztRQUVqQyxJQUFNLE1BQU0sR0FBRyxJQUFJLENBQUMsY0FBYyxDQUFDLElBQUksQ0FBQyxPQUFPLEVBQUUsSUFBSSxFQUFFLENBQUMsSUFBSSxDQUFDLEdBQUcsRUFBRSxFQUFFLENBQUMsRUFBRSxJQUFJLEVBQUUsQ0FBQyxLQUFLLENBQUMsR0FBRyxFQUFFLEdBQUcsRUFBRSxHQUFHLENBQUMsRUFBRSxXQUFXLENBQUMsQ0FBQztRQUNqSCxNQUFNLENBQUMsV0FBVyxDQUFDLENBQUMsRUFBRSxPQUFPLEdBQUcsRUFBRSxDQUFDLENBQUM7UUFDcEMsTUFBTSxDQUFDLE9BQU8sR0FBRyxHQUFHLENBQUM7UUFDckIsSUFBTSxXQUFXLEdBQUcsSUFBSSxDQUFDLGVBQWUsQ0FBQyxNQUFNLEVBQUUsS0FBSyxFQUFFLEVBQUUsRUFBRSxJQUFJLEVBQUUsQ0FBQyxLQUFLLENBQUMsR0FBRyxFQUFFLEVBQUUsRUFBRSxHQUFHLENBQUMsQ0FBQyxDQUFDO1FBQ3hGLFdBQVcsQ0FBQyxJQUFJLENBQUMsV0FBVyxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQztJQUN2QyxDQUFDO0lBRU8sb0NBQWUsR0FBdkI7UUFBQSxpQkFpRUM7UUFoRUcsSUFBTSxJQUFJLEdBQUcsSUFBSSxDQUFDLElBQUksQ0FBQyxjQUFjLEVBQUUsQ0FBQztRQUN4QyxJQUFNLElBQUksR0FBRyxJQUFJLENBQUMsTUFBTSxHQUFHLENBQUMsR0FBRyxJQUFJLENBQUMsUUFBUSxDQUFDO1FBQzdDLElBQU0sT0FBTyxHQUFHLENBQUMsSUFBSSxDQUFDLE1BQU0sR0FBRyxDQUFDLENBQUM7UUFDakMsSUFBTSxLQUFLLEdBQUcsSUFBSSxDQUFDLEtBQUssR0FBRyxDQUFDLEdBQUcsRUFBRSxDQUFDO1FBQ2xDLElBQUksQ0FBQyxXQUFXLEdBQUcsSUFBSSxFQUFFLENBQUMsSUFBSSxDQUFDLGFBQWEsQ0FBQyxDQUFDO1FBQzlDLElBQUksQ0FBQyxXQUFXLENBQUMsY0FBYyxDQUFDLElBQUksQ0FBQyxDQUFDO1FBQ3RDLElBQUksQ0FBQyxXQUFXLENBQUMsTUFBTSxHQUFHLElBQUksQ0FBQyxJQUFJLENBQUM7UUFFcEMsSUFBTSxFQUFFLEdBQUcsSUFBSSxDQUFDLGNBQWMsQ0FBQyxJQUFJLENBQUMsV0FBVyxFQUFFLElBQUksRUFBRSxJQUFJLEVBQUUsQ0FBQyxLQUFLLENBQUMsR0FBRyxFQUFFLEdBQUcsRUFBRSxHQUFHLENBQUMsRUFBRSxXQUFXLENBQUMsQ0FBQztRQUNqRyxFQUFFLENBQUMsT0FBTyxHQUFHLEdBQUcsQ0FBQztRQUVqQixJQUFNLElBQUksR0FBRyxJQUFJLEVBQUUsQ0FBQyxJQUFJLENBQUMsYUFBYSxDQUFDLENBQUM7UUFDeEMsSUFBSSxDQUFDLE1BQU0sR0FBRyxJQUFJLENBQUMsV0FBVyxDQUFDO1FBQy9CLElBQU0sU0FBUyxHQUFHLElBQUksQ0FBQyxHQUFHLENBQUMsR0FBRyxFQUFFLElBQUksQ0FBQyxLQUFLLEdBQUcsRUFBRSxDQUFDLENBQUM7UUFDakQsSUFBTSxVQUFVLEdBQUcsSUFBSSxDQUFDLEdBQUcsQ0FBQyxHQUFHLEVBQUUsSUFBSSxDQUFDLE1BQU0sR0FBRyxHQUFHLENBQUMsQ0FBQztRQUNwRCxJQUFJLENBQUMsY0FBYyxDQUFDLFNBQVMsRUFBRSxVQUFVLENBQUMsQ0FBQztRQUMzQyxJQUFJLENBQUMsV0FBVyxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQztRQUN2QixJQUFNLE1BQU0sR0FBRyxJQUFJLENBQUMsWUFBWSxDQUFDLEVBQUUsQ0FBQyxRQUFRLENBQUMsQ0FBQztRQUM5QyxNQUFNLENBQUMsU0FBUyxHQUFHLElBQUksRUFBRSxDQUFDLEtBQUssQ0FBQyxHQUFHLEVBQUUsR0FBRyxFQUFFLEdBQUcsQ0FBQyxDQUFDO1FBQy9DLE1BQU0sQ0FBQyxTQUFTLENBQUMsQ0FBQyxTQUFTLEdBQUcsQ0FBQyxFQUFFLENBQUMsVUFBVSxHQUFHLENBQUMsRUFBRSxTQUFTLEVBQUUsVUFBVSxFQUFFLEVBQUUsQ0FBQyxDQUFDO1FBQzdFLE1BQU0sQ0FBQyxJQUFJLEVBQUUsQ0FBQztRQUVkLElBQU0sVUFBVSxHQUFHLElBQUksRUFBRSxDQUFDLElBQUksQ0FBQyxlQUFlLENBQUMsQ0FBQztRQUNoRCxVQUFVLENBQUMsTUFBTSxHQUFHLElBQUksQ0FBQztRQUN6QixVQUFVLENBQUMsY0FBYyxDQUFDLEVBQUUsRUFBRSxFQUFFLENBQUMsQ0FBQztRQUNsQyxVQUFVLENBQUMsV0FBVyxDQUFDLENBQUMsRUFBRSxVQUFVLEdBQUcsQ0FBQyxHQUFHLEVBQUUsQ0FBQyxDQUFDO1FBQy9DLElBQU0sUUFBUSxHQUFHLFVBQVUsQ0FBQyxZQUFZLENBQUMsRUFBRSxDQUFDLFFBQVEsQ0FBQyxDQUFDO1FBQ3RELFFBQVEsQ0FBQyxTQUFTLEdBQUcsSUFBSSxFQUFFLENBQUMsS0FBSyxDQUFDLEdBQUcsRUFBRSxHQUFHLEVBQUUsR0FBRyxDQUFDLENBQUM7UUFDakQsUUFBUSxDQUFDLE1BQU0sQ0FBQyxDQUFDLEVBQUUsQ0FBQyxFQUFFLEVBQUUsQ0FBQyxDQUFDO1FBQzFCLFFBQVEsQ0FBQyxJQUFJLEVBQUUsQ0FBQztRQUNoQixJQUFJLENBQUMscUJBQXFCLEdBQUcsVUFBVSxDQUFDO1FBQ3hDLElBQUksQ0FBQyxtQkFBbUIsR0FBRyxVQUFVLENBQUMsWUFBWSxDQUFDLEVBQUUsQ0FBQyxNQUFNLENBQUMsQ0FBQztRQUU5RCxJQUFJLENBQUMsV0FBVyxHQUFHLElBQUksQ0FBQyxlQUFlLENBQUMsSUFBSSxFQUFFLE1BQU0sRUFBRSxFQUFFLEVBQUUsSUFBSSxFQUFFLENBQUMsS0FBSyxDQUFDLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxDQUFDLENBQUMsQ0FBQztRQUNwRixJQUFJLENBQUMsV0FBVyxDQUFDLElBQUksQ0FBQyxXQUFXLENBQUMsQ0FBQyxFQUFFLFVBQVUsR0FBRyxDQUFDLEdBQUcsR0FBRyxDQUFDLENBQUM7UUFDM0QsSUFBSSxDQUFDLFlBQVksR0FBRyxJQUFJLENBQUMsZUFBZSxDQUFDLElBQUksRUFBRSxXQUFXLEVBQUUsRUFBRSxFQUFFLElBQUksRUFBRSxDQUFDLEtBQUssQ0FBQyxHQUFHLEVBQUUsRUFBRSxFQUFFLEdBQUcsQ0FBQyxDQUFDLENBQUM7UUFDNUYsSUFBSSxDQUFDLFlBQVksQ0FBQyxJQUFJLENBQUMsV0FBVyxDQUFDLENBQUMsRUFBRSxVQUFVLEdBQUcsQ0FBQyxHQUFHLEdBQUcsQ0FBQyxDQUFDO1FBRTVELElBQUksQ0FBQyxZQUFZLEdBQUcsSUFBSSxDQUFDLGVBQWUsQ0FBQyxJQUFJLEVBQUUsR0FBRyxFQUFFLEVBQUUsRUFBRSxJQUFJLEVBQUUsQ0FBQyxLQUFLLENBQUMsR0FBRyxFQUFFLEVBQUUsRUFBRSxHQUFHLENBQUMsQ0FBQyxDQUFDO1FBQ3BGLElBQUksQ0FBQyxZQUFZLENBQUMsSUFBSSxDQUFDLFdBQVcsQ0FBQyxDQUFDLEVBQUUsRUFBRSxFQUFFLENBQUMsQ0FBQztRQUM1QyxJQUFJLENBQUMsWUFBWSxHQUFHLElBQUksQ0FBQyxlQUFlLENBQUMsSUFBSSxFQUFFLEtBQUssRUFBRSxFQUFFLEVBQUUsSUFBSSxFQUFFLENBQUMsS0FBSyxDQUFDLEVBQUUsRUFBRSxHQUFHLEVBQUUsR0FBRyxDQUFDLENBQUMsQ0FBQztRQUN0RixJQUFJLENBQUMsWUFBWSxDQUFDLElBQUksQ0FBQyxXQUFXLENBQUMsRUFBRSxFQUFFLEVBQUUsQ0FBQyxDQUFDO1FBQzNDLElBQU0sWUFBWSxHQUFHLElBQUksQ0FBQyxlQUFlLENBQUMsSUFBSSxFQUFFLEtBQUssRUFBRSxFQUFFLEVBQUUsSUFBSSxFQUFFLENBQUMsS0FBSyxDQUFDLEdBQUcsRUFBRSxHQUFHLEVBQUUsR0FBRyxDQUFDLENBQUMsQ0FBQztRQUN4RixZQUFZLENBQUMsSUFBSSxDQUFDLFdBQVcsQ0FBQyxDQUFDLEVBQUUsRUFBRSxDQUFDLEVBQUUsQ0FBQyxDQUFDO1FBQ3hDLElBQU0sWUFBWSxHQUFHLElBQUksQ0FBQyxlQUFlLENBQUMsSUFBSSxFQUFFLElBQUksRUFBRSxFQUFFLEVBQUUsSUFBSSxFQUFFLENBQUMsS0FBSyxDQUFDLEdBQUcsRUFBRSxHQUFHLEVBQUUsR0FBRyxDQUFDLENBQUMsQ0FBQztRQUN2RixZQUFZLENBQUMsSUFBSSxDQUFDLFdBQVcsQ0FBQyxFQUFFLEVBQUUsQ0FBQyxFQUFFLENBQUMsQ0FBQztRQUV2QyxJQUFJLENBQUMsYUFBYSxHQUFHLElBQUksQ0FBQyxlQUFlLENBQUMsSUFBSSxFQUFFLEdBQUcsRUFBRSxFQUFFLEVBQUUsSUFBSSxFQUFFLENBQUMsS0FBSyxDQUFDLEdBQUcsRUFBRSxFQUFFLEVBQUUsR0FBRyxDQUFDLENBQUMsQ0FBQztRQUNyRixJQUFJLENBQUMsYUFBYSxDQUFDLElBQUksQ0FBQyxXQUFXLENBQUMsQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLENBQUM7UUFDNUMsSUFBTSxhQUFhLEdBQUcsSUFBSSxDQUFDLGVBQWUsQ0FBQyxJQUFJLEVBQUUsS0FBSyxFQUFFLEVBQUUsRUFBRSxJQUFJLEVBQUUsQ0FBQyxLQUFLLENBQUMsR0FBRyxFQUFFLEdBQUcsRUFBRSxHQUFHLENBQUMsQ0FBQyxDQUFDO1FBQ3pGLGFBQWEsQ0FBQyxJQUFJLENBQUMsV0FBVyxDQUFDLENBQUMsRUFBRSxDQUFDLEVBQUUsQ0FBQyxDQUFDO1FBRXZDLElBQU0sUUFBUSxHQUFHLElBQUksQ0FBQyxjQUFjLENBQUMsSUFBSSxFQUFFLElBQUksRUFBRSxDQUFDLElBQUksQ0FBQyxHQUFHLEVBQUUsRUFBRSxDQUFDLEVBQUUsSUFBSSxFQUFFLENBQUMsS0FBSyxDQUFDLEdBQUcsRUFBRSxHQUFHLEVBQUUsR0FBRyxDQUFDLEVBQUUsVUFBVSxDQUFDLENBQUM7UUFDMUcsUUFBUSxDQUFDLFdBQVcsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxVQUFVLEdBQUcsQ0FBQyxHQUFHLEVBQUUsQ0FBQyxDQUFDO1FBQzlDLFFBQVEsQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLElBQUksQ0FBQyxTQUFTLENBQUMsU0FBUyxFQUFFLGNBQU0sT0FBQSxLQUFJLENBQUMsU0FBUyxFQUFFLEVBQWhCLENBQWdCLENBQUMsQ0FBQztRQUNqRSxJQUFNLFVBQVUsR0FBRyxJQUFJLENBQUMsZUFBZSxDQUFDLFFBQVEsRUFBRSxNQUFNLEVBQUUsRUFBRSxFQUFFLElBQUksRUFBRSxDQUFDLEtBQUssQ0FBQyxHQUFHLEVBQUUsR0FBRyxFQUFFLEdBQUcsQ0FBQyxDQUFDLENBQUM7UUFDM0YsVUFBVSxDQUFDLElBQUksQ0FBQyxXQUFXLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxDQUFDO1FBRWxDLElBQU0sT0FBTyxHQUFHLElBQUksQ0FBQyxjQUFjLENBQUMsSUFBSSxDQUFDLFdBQVcsRUFBRSxJQUFJLEVBQUUsQ0FBQyxJQUFJLENBQUMsR0FBRyxFQUFFLEVBQUUsQ0FBQyxFQUFFLElBQUksRUFBRSxDQUFDLEtBQUssQ0FBQyxHQUFHLEVBQUUsR0FBRyxFQUFFLEdBQUcsQ0FBQyxFQUFFLFNBQVMsQ0FBQyxDQUFDO1FBQ3BILE9BQU8sQ0FBQyxXQUFXLENBQUMsQ0FBQyxLQUFLLEVBQUUsSUFBSSxHQUFHLEVBQUUsQ0FBQyxDQUFDO1FBQ3ZDLE9BQU8sQ0FBQyxPQUFPLEdBQUcsR0FBRyxDQUFDO1FBQ3RCLE9BQU8sQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLElBQUksQ0FBQyxTQUFTLENBQUMsU0FBUyxFQUFFLGNBQU0sT0FBQSxLQUFJLENBQUMsT0FBTyxFQUFFLEVBQWQsQ0FBYyxDQUFDLENBQUM7UUFDOUQsSUFBTSxTQUFTLEdBQUcsSUFBSSxDQUFDLGVBQWUsQ0FBQyxPQUFPLEVBQUUsSUFBSSxFQUFFLEVBQUUsRUFBRSxJQUFJLEVBQUUsQ0FBQyxLQUFLLENBQUMsR0FBRyxFQUFFLEdBQUcsRUFBRSxHQUFHLENBQUMsQ0FBQyxDQUFDO1FBQ3ZGLFNBQVMsQ0FBQyxJQUFJLENBQUMsV0FBVyxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQztJQUNyQyxDQUFDO0lBaGlDRDtRQURDLFFBQVEsQ0FBQyxFQUFFLENBQUMsS0FBSyxDQUFDOzZDQUNJO0lBR3ZCO1FBREMsUUFBUTsrQ0FDVztJQUxILFVBQVU7UUFEOUIsT0FBTztPQUNhLFVBQVUsQ0FtaUM5QjtJQUFELGlCQUFDO0NBbmlDRCxBQW1pQ0MsQ0FuaUN1QyxFQUFFLENBQUMsU0FBUyxHQW1pQ25EO2tCQW5pQ29CLFVBQVUiLCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyJjb25zdCB7IGNjY2xhc3MsIHByb3BlcnR5IH0gPSBjYy5fZGVjb3JhdG9yO1xuZGVjbGFyZSBjb25zdCB3eDogYW55O1xuXG50eXBlIENlbGxQb3MgPSB7IHI6IG51bWJlcjsgYzogbnVtYmVyIH07XG50eXBlIFVzZXJEYXRhID0ge1xuICAgIG5hbWU6IHN0cmluZztcbiAgICBhdmF0YXJJbmRleDogbnVtYmVyO1xuICAgIGF2YXRhclVybD86IHN0cmluZztcbiAgICBsZXZlbDogbnVtYmVyO1xuICAgIHN0YXJzOiBudW1iZXI7XG4gICAgdG90YWxTY29yZTogbnVtYmVyO1xuICAgIHVubG9ja2VkTGV2ZWxzOiBudW1iZXI7XG4gICAgbGV2ZWxTdGFyczogbnVtYmVyW107XG59O1xuXG5AY2NjbGFzc1xuZXhwb3J0IGRlZmF1bHQgY2xhc3MgSGVsbG93b3JsZCBleHRlbmRzIGNjLkNvbXBvbmVudCB7XG4gICAgQHByb3BlcnR5KGNjLkxhYmVsKVxuICAgIGxhYmVsOiBjYy5MYWJlbCA9IG51bGw7XG5cbiAgICBAcHJvcGVydHlcbiAgICBsZXZlbElkOiBudW1iZXIgPSAxO1xuXG4gICAgcHJpdmF0ZSByZWFkb25seSBncmlkU2l6ZSA9IDg7XG4gICAgcHJpdmF0ZSByZWFkb25seSB0b3RhbExldmVscyA9IDE1O1xuICAgIHByaXZhdGUgcmVhZG9ubHkgc3RvcmFnZUtleSA9ICdjYW5keV9tYXN0ZXJfdXNlcic7XG4gICAgcHJpdmF0ZSByZWFkb25seSBhdmF0YXJFbW9qaXMgPSBbJ/Cfp4EnLCAn8J+NrCcsICfwn42tJywgJ/CfjaknLCAn8J+NkycsICfwn42PJ107XG4gICAgcHJpdmF0ZSByZWFkb25seSBjYW5keUVtb2ppcyA9IFsn8J+NkycsICfwn42LJywgJ/CfjawnLCAn8J+NhycsICfwn42PJywgJ/CfjYonXTtcbiAgICBwcml2YXRlIHJlYWRvbmx5IGNhbmR5Q29sb3JzID0gW1xuICAgICAgICBuZXcgY2MuQ29sb3IoMjQ4LCAxMTMsIDExMyksXG4gICAgICAgIG5ldyBjYy5Db2xvcigyNTEsIDE5MSwgMzYpLFxuICAgICAgICBuZXcgY2MuQ29sb3IoMjQ0LCAxMTQsIDE4MiksXG4gICAgICAgIG5ldyBjYy5Db2xvcigxNjcsIDEzOSwgMjUwKSxcbiAgICAgICAgbmV3IGNjLkNvbG9yKDc0LCAyMjIsIDEyOCksXG4gICAgICAgIG5ldyBjYy5Db2xvcig5NiwgMTY1LCAyNTApLFxuICAgIF07XG5cbiAgICBwcml2YXRlIGdyaWQ6IG51bWJlcltdW10gPSBbXTtcbiAgICBwcml2YXRlIGNlbGxOb2RlczogY2MuTm9kZVtdW10gPSBbXTtcbiAgICBwcml2YXRlIGNlbGxMYWJlbHM6IGNjLkxhYmVsW11bXSA9IFtdO1xuICAgIHByaXZhdGUgY2VsbEdyYXBoaWNzOiBjYy5HcmFwaGljc1tdW10gPSBbXTtcbiAgICBwcml2YXRlIHNlbGVjdGVkOiBDZWxsUG9zIHwgbnVsbCA9IG51bGw7XG4gICAgcHJpdmF0ZSBpc1Byb2Nlc3NpbmcgPSBmYWxzZTtcbiAgICBwcml2YXRlIGdhbWVTdGF0ZTogJ2hvbWUnIHwgJ3BsYXlpbmcnIHwgJ3dvbicgfCAnbG9zdCcgPSAnaG9tZSc7XG4gICAgcHJpdmF0ZSBzY29yZSA9IDA7XG4gICAgcHJpdmF0ZSBtb3ZlcyA9IDI1O1xuICAgIHByaXZhdGUgdGFyZ2V0ID0gMDtcbiAgICBwcml2YXRlIHJld2FyZEFwcGxpZWQgPSBmYWxzZTtcbiAgICBwcml2YXRlIGRyYWdTdGFydFBvczogY2MuVmVjMiA9IG51bGw7XG4gICAgcHJpdmF0ZSBkcmFnU3RhcnRDZWxsOiBDZWxsUG9zIHwgbnVsbCA9IG51bGw7XG4gICAgcHJpdmF0ZSBkcmFnU3dhcHBlZCA9IGZhbHNlO1xuICAgIHByaXZhdGUgYm9hcmRQaXhlbFNpemUgPSAwO1xuICAgIHByaXZhdGUgdG9wSW5zZXQgPSAwO1xuXG4gICAgcHJpdmF0ZSBob21lUm9vdDogY2MuTm9kZSA9IG51bGw7XG4gICAgcHJpdmF0ZSBtYXBSb290OiBjYy5Ob2RlID0gbnVsbDtcbiAgICBwcml2YXRlIHByb2ZpbGVSb290OiBjYy5Ob2RlID0gbnVsbDtcbiAgICBwcml2YXRlIGdhbWVSb290OiBjYy5Ob2RlID0gbnVsbDtcbiAgICBwcml2YXRlIGJvYXJkUm9vdDogY2MuTm9kZSA9IG51bGw7XG4gICAgcHJpdmF0ZSBzY29yZUxhYmVsOiBjYy5MYWJlbCA9IG51bGw7XG4gICAgcHJpdmF0ZSBtb3Zlc0xhYmVsOiBjYy5MYWJlbCA9IG51bGw7XG4gICAgcHJpdmF0ZSBsZXZlbExhYmVsOiBjYy5MYWJlbCA9IG51bGw7XG4gICAgcHJpdmF0ZSB0YXJnZXRMYWJlbDogY2MuTGFiZWwgPSBudWxsO1xuICAgIHByaXZhdGUgdGFyZ2V0RmlsbDogY2MuTm9kZSA9IG51bGw7XG4gICAgcHJpdmF0ZSB0YXJnZXRGaWxsR3JhcGhpY3M6IGNjLkdyYXBoaWNzID0gbnVsbDtcbiAgICBwcml2YXRlIG1vZGFsUm9vdDogY2MuTm9kZSA9IG51bGw7XG4gICAgcHJpdmF0ZSBtb2RhbFRpdGxlOiBjYy5MYWJlbCA9IG51bGw7XG4gICAgcHJpdmF0ZSBtb2RhbFNjb3JlOiBjYy5MYWJlbCA9IG51bGw7XG4gICAgcHJpdmF0ZSBtb2RhbFByaW1hcnlMYWJlbDogY2MuTGFiZWwgPSBudWxsO1xuICAgIHByaXZhdGUgbWFwVXNlck5hbWU6IGNjLkxhYmVsID0gbnVsbDtcbiAgICBwcml2YXRlIG1hcFVzZXJMZXZlbDogY2MuTGFiZWwgPSBudWxsO1xuICAgIHByaXZhdGUgbWFwVXNlclN0YXJzOiBjYy5MYWJlbCA9IG51bGw7XG4gICAgcHJpdmF0ZSBtYXBVc2VyU2NvcmU6IGNjLkxhYmVsID0gbnVsbDtcbiAgICBwcml2YXRlIG1hcEF2YXRhckxhYmVsOiBjYy5MYWJlbCA9IG51bGw7XG4gICAgcHJpdmF0ZSBtYXBBdmF0YXJTcHJpdGU6IGNjLlNwcml0ZSA9IG51bGw7XG4gICAgcHJpdmF0ZSBtYXBBdmF0YXJGYWxsYmFjazogY2MuTm9kZSA9IG51bGw7XG4gICAgcHJpdmF0ZSBsZXZlbEJ1dHRvbnM6IGNjLk5vZGVbXSA9IFtdO1xuICAgIHByaXZhdGUgbGV2ZWxCdXR0b25MYWJlbHM6IGNjLkxhYmVsW10gPSBbXTtcbiAgICBwcml2YXRlIGxldmVsU3RhcnNMYWJlbHM6IGNjLkxhYmVsW10gPSBbXTtcbiAgICBwcml2YXRlIG1hcFNjcm9sbFZpZXc6IGNjLlNjcm9sbFZpZXcgPSBudWxsO1xuICAgIHByaXZhdGUgbWFwU2Nyb2xsQ29udGVudDogY2MuTm9kZSA9IG51bGw7XG4gICAgcHJpdmF0ZSBwcm9maWxlTmFtZTogY2MuTGFiZWwgPSBudWxsO1xuICAgIHByaXZhdGUgcHJvZmlsZUxldmVsOiBjYy5MYWJlbCA9IG51bGw7XG4gICAgcHJpdmF0ZSBwcm9maWxlU3RhcnM6IGNjLkxhYmVsID0gbnVsbDtcbiAgICBwcml2YXRlIHByb2ZpbGVTY29yZTogY2MuTGFiZWwgPSBudWxsO1xuICAgIHByaXZhdGUgcHJvZmlsZUxldmVsczogY2MuTGFiZWwgPSBudWxsO1xuICAgIHByaXZhdGUgcHJvZmlsZUF2YXRhclNwcml0ZTogY2MuU3ByaXRlID0gbnVsbDtcbiAgICBwcml2YXRlIHByb2ZpbGVBdmF0YXJGYWxsYmFjazogY2MuTm9kZSA9IG51bGw7XG5cbiAgICBwcml2YXRlIHVzZXI6IFVzZXJEYXRhID0gbnVsbDtcblxuICAgIG9uTG9hZCgpIHtcbiAgICAgICAgdGhpcy5ub2RlLnJlbW92ZUFsbENoaWxkcmVuKCk7XG4gICAgICAgIHRoaXMudG9wSW5zZXQgPSB0aGlzLmdldFRvcEluc2V0KCk7XG4gICAgICAgIHRoaXMubG9hZFVzZXIoKTtcbiAgICAgICAgdGhpcy50YXJnZXQgPSAxMDAwICsgdGhpcy5sZXZlbElkICogNTAwO1xuICAgICAgICB0aGlzLmNyZWF0ZUhvbWVVSSgpO1xuICAgICAgICB0aGlzLmNyZWF0ZU1hcFVJKCk7XG4gICAgICAgIHRoaXMuY3JlYXRlUHJvZmlsZVVJKCk7XG4gICAgICAgIHRoaXMuY3JlYXRlR2FtZVVJKCk7XG4gICAgICAgIHRoaXMuc2hvd0hvbWUoKTtcbiAgICB9XG5cbiAgICBwcml2YXRlIGNyZWF0ZUhvbWVVSSgpIHtcbiAgICAgICAgY29uc3Qgc2l6ZSA9IHRoaXMubm9kZS5nZXRDb250ZW50U2l6ZSgpO1xuICAgICAgICBjb25zdCB0b3BZID0gc2l6ZS5oZWlnaHQgLyAyIC0gdGhpcy50b3BJbnNldDtcbiAgICAgICAgY29uc3QgYm90dG9tWSA9IC1zaXplLmhlaWdodCAvIDI7XG4gICAgICAgIHRoaXMuaG9tZVJvb3QgPSBuZXcgY2MuTm9kZSgnSG9tZVJvb3QnKTtcbiAgICAgICAgdGhpcy5ob21lUm9vdC5zZXRDb250ZW50U2l6ZShzaXplKTtcbiAgICAgICAgdGhpcy5ob21lUm9vdC5wYXJlbnQgPSB0aGlzLm5vZGU7XG5cbiAgICAgICAgY29uc3QgYmcgPSB0aGlzLmNyZWF0ZVJlY3ROb2RlKHRoaXMuaG9tZVJvb3QsIHNpemUsIG5ldyBjYy5Db2xvcigyMzYsIDcyLCAxNTMpLCAnSG9tZUJnJyk7XG4gICAgICAgIGJnLm9wYWNpdHkgPSAyMjA7XG5cbiAgICAgICAgY29uc3QgdGl0bGUgPSB0aGlzLmNyZWF0ZUxhYmVsTm9kZSh0aGlzLmhvbWVSb290LCAn57OW5p6cXFxu5aSn5biIJywgNjQsIG5ldyBjYy5Db2xvcigyNTUsIDI1NSwgMjU1KSk7XG4gICAgICAgIHRpdGxlLm5vZGUuc2V0UG9zaXRpb24oMCwgdG9wWSAtIDE4MCk7XG4gICAgICAgIHRpdGxlLmxpbmVIZWlnaHQgPSA3MDtcbiAgICAgICAgdGl0bGUuaG9yaXpvbnRhbEFsaWduID0gY2MuTGFiZWwuSG9yaXpvbnRhbEFsaWduLkNFTlRFUjtcblxuICAgICAgICBjb25zdCBzdWIgPSB0aGlzLmNyZWF0ZUxhYmVsTm9kZSh0aGlzLmhvbWVSb290LCAn5qyi6L+O5p2l5Yiw57OW5p6c6LC3JywgMTgsIG5ldyBjYy5Db2xvcigyNTUsIDI1NSwgMjU1KSk7XG4gICAgICAgIHN1Yi5ub2RlLnNldFBvc2l0aW9uKDAsIHRvcFkgLSAyNTApO1xuICAgICAgICBzdWIubm9kZS5vcGFjaXR5ID0gMTgwO1xuXG4gICAgICAgIGNvbnN0IHBsYXlCdG4gPSB0aGlzLmNyZWF0ZUNpcmNsZUJ1dHRvbih0aGlzLmhvbWVSb290LCAxMjAsIG5ldyBjYy5Db2xvcigyNDgsIDExMywgMTEzKSwgJ+W8gOWniycpO1xuICAgICAgICBwbGF5QnRuLm5vZGUuc2V0UG9zaXRpb24oMCwgMTApO1xuICAgICAgICBwbGF5QnRuLm5vZGUub24oY2MuTm9kZS5FdmVudFR5cGUuVE9VQ0hfRU5ELCAoKSA9PiB0aGlzLmhhbmRsZVBsYXkoKSk7XG5cbiAgICAgICAgY29uc3QgcHJvZmlsZUJ0biA9IHRoaXMuY3JlYXRlUmVjdE5vZGUodGhpcy5ob21lUm9vdCwgbmV3IGNjLlNpemUoMTYwLCA0NCksIG5ldyBjYy5Db2xvcigyNTUsIDI1NSwgMjU1KSwgJ1Byb2ZpbGVCdG4nKTtcbiAgICAgICAgcHJvZmlsZUJ0bi5zZXRQb3NpdGlvbigwLCBib3R0b21ZICsgMTQwKTtcbiAgICAgICAgcHJvZmlsZUJ0bi5vcGFjaXR5ID0gMjAwO1xuICAgICAgICBwcm9maWxlQnRuLm9uKGNjLk5vZGUuRXZlbnRUeXBlLlRPVUNIX0VORCwgKCkgPT4gdGhpcy5zaG93UHJvZmlsZSgpKTtcbiAgICAgICAgY29uc3QgcHJvZmlsZUxhYmVsID0gdGhpcy5jcmVhdGVMYWJlbE5vZGUocHJvZmlsZUJ0biwgJ+S4quS6uuS4reW/gycsIDE2LCBuZXcgY2MuQ29sb3IoMjM2LCA3MiwgMTUzKSk7XG4gICAgICAgIHByb2ZpbGVMYWJlbC5ub2RlLnNldFBvc2l0aW9uKDAsIDApO1xuXG4gICAgICAgIGNvbnN0IGZvb3RlciA9IHRoaXMuY3JlYXRlTGFiZWxOb2RlKHRoaXMuaG9tZVJvb3QsICcyMDI0IOezluaenOiwt+W3peS9nOWupCcsIDE0LCBuZXcgY2MuQ29sb3IoMjU1LCAyNTUsIDI1NSkpO1xuICAgICAgICBmb290ZXIubm9kZS5zZXRQb3NpdGlvbigwLCBib3R0b21ZICsgNDApO1xuICAgICAgICBmb290ZXIubm9kZS5vcGFjaXR5ID0gMTQwO1xuICAgIH1cblxuICAgIHByaXZhdGUgY3JlYXRlR2FtZVVJKCkge1xuICAgICAgICBjb25zdCBzaXplID0gdGhpcy5ub2RlLmdldENvbnRlbnRTaXplKCk7XG4gICAgICAgIHRoaXMuZ2FtZVJvb3QgPSBuZXcgY2MuTm9kZSgnR2FtZVJvb3QnKTtcbiAgICAgICAgdGhpcy5nYW1lUm9vdC5zZXRDb250ZW50U2l6ZShzaXplKTtcbiAgICAgICAgdGhpcy5nYW1lUm9vdC5wYXJlbnQgPSB0aGlzLm5vZGU7XG5cbiAgICAgICAgY29uc3QgYmcgPSB0aGlzLmNyZWF0ZVJlY3ROb2RlKHRoaXMuZ2FtZVJvb3QsIHNpemUsIG5ldyBjYy5Db2xvcigyNDQsIDExNCwgMTgyKSwgJ0dhbWVCZycpO1xuICAgICAgICBiZy5vcGFjaXR5ID0gMjM1O1xuXG4gICAgICAgIHRoaXMuY3JlYXRlSGVhZGVyKCk7XG4gICAgICAgIHRoaXMuY3JlYXRlVGFyZ2V0QmFyKCk7XG4gICAgICAgIHRoaXMuY3JlYXRlQm9hcmQoKTtcbiAgICAgICAgdGhpcy5jcmVhdGVGb290ZXIoKTtcbiAgICAgICAgdGhpcy5jcmVhdGVNb2RhbCgpO1xuICAgIH1cblxuICAgIHByaXZhdGUgY3JlYXRlSGVhZGVyKCkge1xuICAgICAgICBjb25zdCBzaXplID0gdGhpcy5ub2RlLmdldENvbnRlbnRTaXplKCk7XG4gICAgICAgIGNvbnN0IHRvcFkgPSBzaXplLmhlaWdodCAvIDIgLSB0aGlzLnRvcEluc2V0O1xuICAgICAgICBjb25zdCBlZGdlWCA9IHNpemUud2lkdGggLyAyIC0gMTAwO1xuICAgICAgICBjb25zdCBiYWNrWCA9IC1zaXplLndpZHRoIC8gMiArIDcwO1xuICAgICAgICBjb25zdCBzY29yZVggPSBiYWNrWCArIDEyMDtcbiAgICAgICAgY29uc3QgbW92ZXNYID0gc2l6ZS53aWR0aCAvIDIgLSA5MDtcbiAgICAgICAgY29uc3QgaGVhZGVyID0gbmV3IGNjLk5vZGUoJ0hlYWRlcicpO1xuICAgICAgICBoZWFkZXIucGFyZW50ID0gdGhpcy5nYW1lUm9vdDtcbiAgICAgICAgaGVhZGVyLnNldFBvc2l0aW9uKDAsIHRvcFkgLSA3MCk7XG5cbiAgICAgICAgY29uc3QgYmFja0J0biA9IHRoaXMuY3JlYXRlUmVjdE5vZGUoaGVhZGVyLCBuZXcgY2MuU2l6ZSg4MCwgMzIpLCBuZXcgY2MuQ29sb3IoMjU1LCAyNTUsIDI1NSksICdCYWNrQnRuJyk7XG4gICAgICAgIGJhY2tCdG4uc2V0UG9zaXRpb24oYmFja1gsIDApO1xuICAgICAgICBiYWNrQnRuLm9wYWNpdHkgPSAyMDA7XG4gICAgICAgIGJhY2tCdG4ub24oY2MuTm9kZS5FdmVudFR5cGUuVE9VQ0hfRU5ELCAoKSA9PiB0aGlzLnNob3dIb21lKCkpO1xuICAgICAgICBjb25zdCBiYWNrTGFiZWwgPSB0aGlzLmNyZWF0ZUxhYmVsTm9kZShiYWNrQnRuLCAn6L+U5ZueJywgMTIsIG5ldyBjYy5Db2xvcigxMDcsIDExNCwgMTI4KSk7XG4gICAgICAgIGJhY2tMYWJlbC5ub2RlLnNldFBvc2l0aW9uKDAsIDApO1xuXG4gICAgICAgIGNvbnN0IHNjb3JlVGl0bGUgPSB0aGlzLmNyZWF0ZUxhYmVsTm9kZShoZWFkZXIsICflvpfliIYnLCAxNCwgbmV3IGNjLkNvbG9yKDI1NSwgMjU1LCAyNTUpKTtcbiAgICAgICAgc2NvcmVUaXRsZS5ub2RlLnNldFBvc2l0aW9uKHNjb3JlWCwgMTApO1xuICAgICAgICBzY29yZVRpdGxlLm5vZGUub3BhY2l0eSA9IDE4MDtcbiAgICAgICAgdGhpcy5zY29yZUxhYmVsID0gdGhpcy5jcmVhdGVMYWJlbE5vZGUoaGVhZGVyLCAnMCcsIDI4LCBuZXcgY2MuQ29sb3IoMjU1LCAyNTUsIDI1NSkpO1xuICAgICAgICB0aGlzLnNjb3JlTGFiZWwubm9kZS5zZXRQb3NpdGlvbihzY29yZVgsIC0xOCk7XG5cbiAgICAgICAgY29uc3QgbW92ZXNUaXRsZSA9IHRoaXMuY3JlYXRlTGFiZWxOb2RlKGhlYWRlciwgJ+atpeaVsCcsIDE0LCBuZXcgY2MuQ29sb3IoMjU1LCAyNTUsIDI1NSkpO1xuICAgICAgICBtb3Zlc1RpdGxlLm5vZGUuc2V0UG9zaXRpb24obW92ZXNYLCAxMCk7XG4gICAgICAgIG1vdmVzVGl0bGUubm9kZS5vcGFjaXR5ID0gMTgwO1xuICAgICAgICB0aGlzLm1vdmVzTGFiZWwgPSB0aGlzLmNyZWF0ZUxhYmVsTm9kZShoZWFkZXIsICcyNScsIDI4LCBuZXcgY2MuQ29sb3IoMjU1LCAyNTUsIDI1NSkpO1xuICAgICAgICB0aGlzLm1vdmVzTGFiZWwubm9kZS5zZXRQb3NpdGlvbihtb3Zlc1gsIC0xOCk7XG5cbiAgICAgICAgdGhpcy5sZXZlbExhYmVsID0gdGhpcy5jcmVhdGVMYWJlbE5vZGUoaGVhZGVyLCAn56ysIDEg5YWzJywgMTYsIG5ldyBjYy5Db2xvcigyNTUsIDI1NSwgMjU1KSk7XG4gICAgICAgIHRoaXMubGV2ZWxMYWJlbC5ub2RlLnNldFBvc2l0aW9uKDAsIDApO1xuICAgICAgICB0aGlzLmxldmVsTGFiZWwubm9kZS5vcGFjaXR5ID0gMjAwO1xuICAgIH1cblxuICAgIHByaXZhdGUgY3JlYXRlVGFyZ2V0QmFyKCkge1xuICAgICAgICBjb25zdCBzaXplID0gdGhpcy5ub2RlLmdldENvbnRlbnRTaXplKCk7XG4gICAgICAgIGNvbnN0IHRvcFkgPSBzaXplLmhlaWdodCAvIDIgLSB0aGlzLnRvcEluc2V0O1xuICAgICAgICBjb25zdCBiYXJSb290ID0gbmV3IGNjLk5vZGUoJ1RhcmdldEJhcicpO1xuICAgICAgICBiYXJSb290LnBhcmVudCA9IHRoaXMuZ2FtZVJvb3Q7XG4gICAgICAgIGJhclJvb3Quc2V0UG9zaXRpb24oMCwgdG9wWSAtIDEzMCk7XG5cbiAgICAgICAgY29uc3QgYmFyU2l6ZSA9IG5ldyBjYy5TaXplKDM2MCwgMTYpO1xuICAgICAgICBjb25zdCBiYXJCZyA9IHRoaXMuY3JlYXRlUmVjdE5vZGUoYmFyUm9vdCwgYmFyU2l6ZSwgbmV3IGNjLkNvbG9yKDI1NSwgMjU1LCAyNTUpLCAnVGFyZ2V0QmcnKTtcbiAgICAgICAgYmFyQmcub3BhY2l0eSA9IDgwO1xuXG4gICAgICAgIHRoaXMudGFyZ2V0RmlsbCA9IG5ldyBjYy5Ob2RlKCdUYXJnZXRGaWxsJyk7XG4gICAgICAgIHRoaXMudGFyZ2V0RmlsbC5wYXJlbnQgPSBiYXJSb290O1xuICAgICAgICB0aGlzLnRhcmdldEZpbGwuc2V0Q29udGVudFNpemUoYmFyU2l6ZSk7XG4gICAgICAgIHRoaXMudGFyZ2V0RmlsbC5zZXRBbmNob3JQb2ludCgwLCAwLjUpO1xuICAgICAgICB0aGlzLnRhcmdldEZpbGwuc2V0UG9zaXRpb24oLWJhclNpemUud2lkdGggLyAyLCAwKTtcbiAgICAgICAgdGhpcy50YXJnZXRGaWxsR3JhcGhpY3MgPSB0aGlzLnRhcmdldEZpbGwuYWRkQ29tcG9uZW50KGNjLkdyYXBoaWNzKTtcbiAgICAgICAgdGhpcy50YXJnZXRGaWxsR3JhcGhpY3MuZmlsbENvbG9yID0gbmV3IGNjLkNvbG9yKDI1MSwgMTkxLCAzNik7XG5cbiAgICAgICAgdGhpcy50YXJnZXRMYWJlbCA9IHRoaXMuY3JlYXRlTGFiZWxOb2RlKGJhclJvb3QsIGDnm67moIfvvJoke3RoaXMudGFyZ2V0fWAsIDE0LCBuZXcgY2MuQ29sb3IoMjU1LCAyNTUsIDI1NSkpO1xuICAgICAgICB0aGlzLnRhcmdldExhYmVsLm5vZGUuc2V0UG9zaXRpb24oMCwgLTI0KTtcbiAgICB9XG5cbiAgICBwcml2YXRlIGNyZWF0ZUJvYXJkKCkge1xuICAgICAgICBjb25zdCBzaXplID0gdGhpcy5ub2RlLmdldENvbnRlbnRTaXplKCk7XG4gICAgICAgIGNvbnN0IHRvcFkgPSBzaXplLmhlaWdodCAvIDI7XG4gICAgICAgIGNvbnN0IGJvdHRvbVkgPSAtc2l6ZS5oZWlnaHQgLyAyO1xuICAgICAgICB0aGlzLmJvYXJkUm9vdCA9IG5ldyBjYy5Ob2RlKCdCb2FyZCcpO1xuICAgICAgICB0aGlzLmJvYXJkUm9vdC5wYXJlbnQgPSB0aGlzLmdhbWVSb290O1xuICAgICAgICBjb25zdCBoZWFkZXJZID0gdG9wWSAtIDcwO1xuICAgICAgICBjb25zdCB0YXJnZXRZID0gdG9wWSAtIDEzMDtcbiAgICAgICAgY29uc3QgZm9vdGVyWSA9IGJvdHRvbVkgKyA4MDtcbiAgICAgICAgY29uc3QgYm9hcmRDZW50ZXJZID0gKHRhcmdldFkgKyBmb290ZXJZKSAvIDIgLSAxMDtcbiAgICAgICAgdGhpcy5ib2FyZFJvb3Quc2V0UG9zaXRpb24oMCwgYm9hcmRDZW50ZXJZKTtcblxuICAgICAgICBjb25zdCBjZWxsU2l6ZSA9IDUyO1xuICAgICAgICBjb25zdCBnYXAgPSA2O1xuICAgICAgICBjb25zdCBib2FyZFNpemUgPSB0aGlzLmdyaWRTaXplICogY2VsbFNpemUgKyAodGhpcy5ncmlkU2l6ZSAtIDEpICogZ2FwO1xuICAgICAgICB0aGlzLmJvYXJkUGl4ZWxTaXplID0gYm9hcmRTaXplO1xuICAgICAgICBjb25zdCBzdGFydFggPSAtYm9hcmRTaXplIC8gMiArIGNlbGxTaXplIC8gMjtcbiAgICAgICAgY29uc3Qgc3RhcnRZID0gYm9hcmRTaXplIC8gMiAtIGNlbGxTaXplIC8gMjtcblxuICAgICAgICBmb3IgKGxldCByID0gMDsgciA8IHRoaXMuZ3JpZFNpemU7IHIrKykge1xuICAgICAgICAgICAgdGhpcy5jZWxsTm9kZXNbcl0gPSBbXTtcbiAgICAgICAgICAgIHRoaXMuY2VsbExhYmVsc1tyXSA9IFtdO1xuICAgICAgICAgICAgdGhpcy5jZWxsR3JhcGhpY3Nbcl0gPSBbXTtcbiAgICAgICAgICAgIGZvciAobGV0IGMgPSAwOyBjIDwgdGhpcy5ncmlkU2l6ZTsgYysrKSB7XG4gICAgICAgICAgICAgICAgY29uc3QgY2VsbCA9IG5ldyBjYy5Ob2RlKGBDZWxsLSR7cn0tJHtjfWApO1xuICAgICAgICAgICAgICAgIGNlbGwucGFyZW50ID0gdGhpcy5ib2FyZFJvb3Q7XG4gICAgICAgICAgICAgICAgY2VsbC5zZXRDb250ZW50U2l6ZShjZWxsU2l6ZSwgY2VsbFNpemUpO1xuICAgICAgICAgICAgICAgIGNlbGwuc2V0UG9zaXRpb24oc3RhcnRYICsgYyAqIChjZWxsU2l6ZSArIGdhcCksIHN0YXJ0WSAtIHIgKiAoY2VsbFNpemUgKyBnYXApKTtcbiAgICAgICAgICAgICAgICBjZWxsLm9uKGNjLk5vZGUuRXZlbnRUeXBlLlRPVUNIX1NUQVJULCAoZXZlbnQ6IGNjLkV2ZW50LkV2ZW50VG91Y2gpID0+XG4gICAgICAgICAgICAgICAgICAgIHRoaXMub25DZWxsVG91Y2hTdGFydChyLCBjLCBldmVudCksXG4gICAgICAgICAgICAgICAgKTtcbiAgICAgICAgICAgICAgICBjZWxsLm9uKGNjLk5vZGUuRXZlbnRUeXBlLlRPVUNIX01PVkUsIChldmVudDogY2MuRXZlbnQuRXZlbnRUb3VjaCkgPT5cbiAgICAgICAgICAgICAgICAgICAgdGhpcy5vbkNlbGxUb3VjaE1vdmUociwgYywgZXZlbnQpLFxuICAgICAgICAgICAgICAgICk7XG4gICAgICAgICAgICAgICAgY2VsbC5vbihjYy5Ob2RlLkV2ZW50VHlwZS5UT1VDSF9FTkQsIChldmVudDogY2MuRXZlbnQuRXZlbnRUb3VjaCkgPT5cbiAgICAgICAgICAgICAgICAgICAgdGhpcy5vbkNlbGxUb3VjaEVuZChyLCBjLCBldmVudCksXG4gICAgICAgICAgICAgICAgKTtcbiAgICAgICAgICAgICAgICBjZWxsLm9uKGNjLk5vZGUuRXZlbnRUeXBlLlRPVUNIX0NBTkNFTCwgKGV2ZW50OiBjYy5FdmVudC5FdmVudFRvdWNoKSA9PlxuICAgICAgICAgICAgICAgICAgICB0aGlzLm9uQ2VsbFRvdWNoRW5kKHIsIGMsIGV2ZW50KSxcbiAgICAgICAgICAgICAgICApO1xuXG4gICAgICAgICAgICAgICAgY29uc3QgZ3JhcGhpY3MgPSBjZWxsLmFkZENvbXBvbmVudChjYy5HcmFwaGljcyk7XG4gICAgICAgICAgICAgICAgZ3JhcGhpY3MubGluZVdpZHRoID0gMDtcblxuICAgICAgICAgICAgICAgIGNvbnN0IGxhYmVsID0gY2VsbC5hZGRDb21wb25lbnQoY2MuTGFiZWwpO1xuICAgICAgICAgICAgICAgIGxhYmVsLnN0cmluZyA9ICcnO1xuICAgICAgICAgICAgICAgIGxhYmVsLmZvbnRTaXplID0gMjQ7XG4gICAgICAgICAgICAgICAgbGFiZWwubGluZUhlaWdodCA9IDI2O1xuICAgICAgICAgICAgICAgIGxhYmVsLmhvcml6b250YWxBbGlnbiA9IGNjLkxhYmVsLkhvcml6b250YWxBbGlnbi5DRU5URVI7XG4gICAgICAgICAgICAgICAgbGFiZWwudmVydGljYWxBbGlnbiA9IGNjLkxhYmVsLlZlcnRpY2FsQWxpZ24uQ0VOVEVSO1xuXG4gICAgICAgICAgICAgICAgdGhpcy5jZWxsTm9kZXNbcl1bY10gPSBjZWxsO1xuICAgICAgICAgICAgICAgIHRoaXMuY2VsbExhYmVsc1tyXVtjXSA9IGxhYmVsO1xuICAgICAgICAgICAgICAgIHRoaXMuY2VsbEdyYXBoaWNzW3JdW2NdID0gZ3JhcGhpY3M7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBwcml2YXRlIGNyZWF0ZUZvb3RlcigpIHtcbiAgICAgICAgY29uc3Qgc2l6ZSA9IHRoaXMubm9kZS5nZXRDb250ZW50U2l6ZSgpO1xuICAgICAgICBjb25zdCBib3R0b21ZID0gLXNpemUuaGVpZ2h0IC8gMjtcbiAgICAgICAgY29uc3QgZm9vdGVyID0gbmV3IGNjLk5vZGUoJ0Zvb3RlcicpO1xuICAgICAgICBmb290ZXIucGFyZW50ID0gdGhpcy5nYW1lUm9vdDtcbiAgICAgICAgZm9vdGVyLnNldFBvc2l0aW9uKDAsIGJvdHRvbVkgKyA4MCk7XG5cbiAgICAgICAgY29uc3QgcG93ZXJzID0gWyfwn5qAJywgJ/CfkqMnLCAn8J+MiCddO1xuICAgICAgICBwb3dlcnMuZm9yRWFjaCgoZW1vamksIGluZGV4KSA9PiB7XG4gICAgICAgICAgICBjb25zdCBidG4gPSB0aGlzLmNyZWF0ZUNpcmNsZUJ1dHRvbihmb290ZXIsIDQ0LCBuZXcgY2MuQ29sb3IoMjU1LCAyNTUsIDI1NSksIGVtb2ppKTtcbiAgICAgICAgICAgIGJ0bi5ub2RlLnNldFBvc2l0aW9uKC05MCArIGluZGV4ICogOTAsIDApO1xuICAgICAgICAgICAgYnRuLm5vZGUub3BhY2l0eSA9IDIwMDtcbiAgICAgICAgfSk7XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBjcmVhdGVNb2RhbCgpIHtcbiAgICAgICAgdGhpcy5tb2RhbFJvb3QgPSBuZXcgY2MuTm9kZSgnTW9kYWwnKTtcbiAgICAgICAgdGhpcy5tb2RhbFJvb3QucGFyZW50ID0gdGhpcy5nYW1lUm9vdDtcbiAgICAgICAgdGhpcy5tb2RhbFJvb3Quc2V0Q29udGVudFNpemUodGhpcy5nYW1lUm9vdC5nZXRDb250ZW50U2l6ZSgpKTtcbiAgICAgICAgdGhpcy5tb2RhbFJvb3QuYWN0aXZlID0gZmFsc2U7XG5cbiAgICAgICAgY29uc3Qgb3ZlcmxheSA9IHRoaXMuY3JlYXRlUmVjdE5vZGUodGhpcy5tb2RhbFJvb3QsIHRoaXMuZ2FtZVJvb3QuZ2V0Q29udGVudFNpemUoKSwgbmV3IGNjLkNvbG9yKDAsIDAsIDApLCAnT3ZlcmxheScpO1xuICAgICAgICBvdmVybGF5Lm9wYWNpdHkgPSAxNjA7XG4gICAgICAgIHRoaXMubW9kYWxSb290LmFkZENvbXBvbmVudChjYy5CbG9ja0lucHV0RXZlbnRzKTtcblxuICAgICAgICBjb25zdCBwYW5lbCA9IG5ldyBjYy5Ob2RlKCdQYW5lbCcpO1xuICAgICAgICBwYW5lbC5wYXJlbnQgPSB0aGlzLm1vZGFsUm9vdDtcbiAgICAgICAgcGFuZWwuc2V0Q29udGVudFNpemUoMzIwLCAzMDApO1xuICAgICAgICBwYW5lbC5zZXRQb3NpdGlvbigwLCAwKTtcbiAgICAgICAgY29uc3QgcGFuZWxCZyA9IHBhbmVsLmFkZENvbXBvbmVudChjYy5HcmFwaGljcyk7XG4gICAgICAgIHBhbmVsQmcuZmlsbENvbG9yID0gbmV3IGNjLkNvbG9yKDI1NSwgMjU1LCAyNTUpO1xuICAgICAgICBwYW5lbEJnLnJvdW5kUmVjdCgtMTYwLCAtMTUwLCAzMjAsIDMwMCwgMjApO1xuICAgICAgICBwYW5lbEJnLmZpbGwoKTtcblxuICAgICAgICB0aGlzLm1vZGFsVGl0bGUgPSB0aGlzLmNyZWF0ZUxhYmVsTm9kZShwYW5lbCwgJ+mAmuWFs+aIkOWKn++8gScsIDI4LCBuZXcgY2MuQ29sb3IoMjM2LCA3MiwgMTUzKSk7XG4gICAgICAgIHRoaXMubW9kYWxUaXRsZS5ub2RlLnNldFBvc2l0aW9uKDAsIDgwKTtcblxuICAgICAgICB0aGlzLm1vZGFsU2NvcmUgPSB0aGlzLmNyZWF0ZUxhYmVsTm9kZShwYW5lbCwgJ+acgOe7iOW+l+WIhu+8mjAnLCAxOCwgbmV3IGNjLkNvbG9yKDEwNywgMTE0LCAxMjgpKTtcbiAgICAgICAgdGhpcy5tb2RhbFNjb3JlLm5vZGUuc2V0UG9zaXRpb24oMCwgNDApO1xuXG4gICAgICAgIGNvbnN0IHByaW1hcnkgPSB0aGlzLmNyZWF0ZVJlY3ROb2RlKHBhbmVsLCBuZXcgY2MuU2l6ZSgyMjAsIDUwKSwgbmV3IGNjLkNvbG9yKDI0NCwgMTE0LCAxODIpLCAnUHJpbWFyeUJ0bicpO1xuICAgICAgICBwcmltYXJ5LnNldFBvc2l0aW9uKDAsIC0yMCk7XG4gICAgICAgIHByaW1hcnkub24oY2MuTm9kZS5FdmVudFR5cGUuVE9VQ0hfRU5ELCAoKSA9PiB0aGlzLm9uUHJpbWFyeUFjdGlvbigpKTtcbiAgICAgICAgdGhpcy5tb2RhbFByaW1hcnlMYWJlbCA9IHRoaXMuY3JlYXRlTGFiZWxOb2RlKHByaW1hcnksICfnu6fnu60nLCAxOCwgbmV3IGNjLkNvbG9yKDI1NSwgMjU1LCAyNTUpKTtcbiAgICAgICAgdGhpcy5tb2RhbFByaW1hcnlMYWJlbC5ub2RlLnNldFBvc2l0aW9uKDAsIDApO1xuXG4gICAgICAgIGNvbnN0IHNlY29uZGFyeSA9IHRoaXMuY3JlYXRlTGFiZWxOb2RlKHBhbmVsLCAn6L+U5Zue5Zyw5Zu+JywgMTQsIG5ldyBjYy5Db2xvcigxNTYsIDE2MywgMTc1KSk7XG4gICAgICAgIHNlY29uZGFyeS5ub2RlLnNldFBvc2l0aW9uKDAsIC04MCk7XG4gICAgICAgIHNlY29uZGFyeS5ub2RlLm9uKGNjLk5vZGUuRXZlbnRUeXBlLlRPVUNIX0VORCwgKCkgPT4gdGhpcy5zaG93TWFwKCkpO1xuICAgIH1cblxuICAgIHByaXZhdGUgc3RhcnRHYW1lKGxldmVsPzogbnVtYmVyKSB7XG4gICAgICAgIGlmIChsZXZlbCkgdGhpcy5sZXZlbElkID0gbGV2ZWw7XG4gICAgICAgIHRoaXMuc2NvcmUgPSAwO1xuICAgICAgICB0aGlzLm1vdmVzID0gMjU7XG4gICAgICAgIHRoaXMucmV3YXJkQXBwbGllZCA9IGZhbHNlO1xuICAgICAgICB0aGlzLmdhbWVTdGF0ZSA9ICdwbGF5aW5nJztcbiAgICAgICAgdGhpcy50YXJnZXQgPSAxMDAwICsgdGhpcy5sZXZlbElkICogNTAwO1xuICAgICAgICB0aGlzLnVwZGF0ZUhlYWRlcigpO1xuICAgICAgICB0aGlzLnVwZGF0ZVRhcmdldEJhcigpO1xuICAgICAgICB0aGlzLmNyZWF0ZUJvYXJkRGF0YSgpO1xuICAgICAgICB0aGlzLnJlbmRlckJvYXJkKCk7XG4gICAgICAgIHRoaXMuaG9tZVJvb3QuYWN0aXZlID0gZmFsc2U7XG4gICAgICAgIHRoaXMubWFwUm9vdC5hY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgdGhpcy5wcm9maWxlUm9vdC5hY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgdGhpcy5nYW1lUm9vdC5hY3RpdmUgPSB0cnVlO1xuICAgICAgICB0aGlzLm1vZGFsUm9vdC5hY3RpdmUgPSBmYWxzZTtcbiAgICB9XG5cbiAgICBwcml2YXRlIHNob3dIb21lKCkge1xuICAgICAgICB0aGlzLmhvbWVSb290LmFjdGl2ZSA9IHRydWU7XG4gICAgICAgIHRoaXMubWFwUm9vdC5hY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgdGhpcy5wcm9maWxlUm9vdC5hY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgdGhpcy5nYW1lUm9vdC5hY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgdGhpcy5nYW1lU3RhdGUgPSAnaG9tZSc7XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBzaG93TWFwKCkge1xuICAgICAgICB0aGlzLmhvbWVSb290LmFjdGl2ZSA9IGZhbHNlO1xuICAgICAgICB0aGlzLm1hcFJvb3QuYWN0aXZlID0gdHJ1ZTtcbiAgICAgICAgdGhpcy5wcm9maWxlUm9vdC5hY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgdGhpcy5nYW1lUm9vdC5hY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgdGhpcy51cGRhdGVVc2VyVUkoKTtcbiAgICAgICAgaWYgKHRoaXMubWFwU2Nyb2xsVmlldykge1xuICAgICAgICAgICAgdGhpcy5tYXBTY3JvbGxWaWV3LnN0b3BBdXRvU2Nyb2xsKCk7XG4gICAgICAgICAgICB0aGlzLm1hcFNjcm9sbFZpZXcuc2Nyb2xsVG9Ub3AoMC4wMSk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBwcml2YXRlIHNob3dQcm9maWxlKCkge1xuICAgICAgICB0aGlzLmhvbWVSb290LmFjdGl2ZSA9IGZhbHNlO1xuICAgICAgICB0aGlzLm1hcFJvb3QuYWN0aXZlID0gZmFsc2U7XG4gICAgICAgIHRoaXMucHJvZmlsZVJvb3QuYWN0aXZlID0gdHJ1ZTtcbiAgICAgICAgdGhpcy5nYW1lUm9vdC5hY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgdGhpcy51cGRhdGVVc2VyVUkoKTtcbiAgICB9XG5cbiAgICBwcml2YXRlIGNyZWF0ZUJvYXJkRGF0YSgpIHtcbiAgICAgICAgdGhpcy5ncmlkID0gW107XG4gICAgICAgIGZvciAobGV0IHIgPSAwOyByIDwgdGhpcy5ncmlkU2l6ZTsgcisrKSB7XG4gICAgICAgICAgICBjb25zdCByb3c6IG51bWJlcltdID0gW107XG4gICAgICAgICAgICBmb3IgKGxldCBjID0gMDsgYyA8IHRoaXMuZ3JpZFNpemU7IGMrKykge1xuICAgICAgICAgICAgICAgIGxldCBvcHRpb25zOiBudW1iZXJbXSA9IFtdO1xuICAgICAgICAgICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdGhpcy5jYW5keUVtb2ppcy5sZW5ndGg7IGkrKykge1xuICAgICAgICAgICAgICAgICAgICBvcHRpb25zLnB1c2goaSk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGlmIChjID49IDIgJiYgcm93W2MgLSAxXSA9PT0gcm93W2MgLSAyXSkge1xuICAgICAgICAgICAgICAgICAgICBvcHRpb25zID0gb3B0aW9ucy5maWx0ZXIoKHQpID0+IHQgIT09IHJvd1tjIC0gMV0pO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBpZiAociA+PSAyICYmIHRoaXMuZ3JpZFtyIC0gMV1bY10gPT09IHRoaXMuZ3JpZFtyIC0gMl1bY10pIHtcbiAgICAgICAgICAgICAgICAgICAgb3B0aW9ucyA9IG9wdGlvbnMuZmlsdGVyKCh0KSA9PiB0ICE9PSB0aGlzLmdyaWRbciAtIDFdW2NdKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgcm93W2NdID0gb3B0aW9uc1tNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiBvcHRpb25zLmxlbmd0aCldO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgdGhpcy5ncmlkLnB1c2gocm93KTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHByaXZhdGUgcmVuZGVyQm9hcmQoKSB7XG4gICAgICAgIGZvciAobGV0IHIgPSAwOyByIDwgdGhpcy5ncmlkU2l6ZTsgcisrKSB7XG4gICAgICAgICAgICBmb3IgKGxldCBjID0gMDsgYyA8IHRoaXMuZ3JpZFNpemU7IGMrKykge1xuICAgICAgICAgICAgICAgIHRoaXMudXBkYXRlQ2VsbChyLCBjKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH1cblxuICAgIHByaXZhdGUgdXBkYXRlQ2VsbChyOiBudW1iZXIsIGM6IG51bWJlcikge1xuICAgICAgICBjb25zdCB0eXBlID0gdGhpcy5ncmlkW3JdW2NdO1xuICAgICAgICBjb25zdCBub2RlID0gdGhpcy5jZWxsTm9kZXNbcl1bY107XG4gICAgICAgIGNvbnN0IGxhYmVsID0gdGhpcy5jZWxsTGFiZWxzW3JdW2NdO1xuICAgICAgICBjb25zdCBncmFwaGljcyA9IHRoaXMuY2VsbEdyYXBoaWNzW3JdW2NdO1xuXG4gICAgICAgIGlmICh0eXBlIDwgMCkge1xuICAgICAgICAgICAgbm9kZS5vcGFjaXR5ID0gMDtcbiAgICAgICAgICAgIGxhYmVsLnN0cmluZyA9ICcnO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgbm9kZS5vcGFjaXR5ID0gMjU1O1xuICAgICAgICBsYWJlbC5zdHJpbmcgPSB0aGlzLmNhbmR5RW1vamlzW3R5cGVdO1xuICAgICAgICBncmFwaGljcy5jbGVhcigpO1xuICAgICAgICBncmFwaGljcy5maWxsQ29sb3IgPSB0aGlzLmNhbmR5Q29sb3JzW3R5cGVdO1xuICAgICAgICBncmFwaGljcy5yb3VuZFJlY3QoLTI2LCAtMjYsIDUyLCA1MiwgMTIpO1xuICAgICAgICBncmFwaGljcy5maWxsKCk7XG4gICAgfVxuXG4gICAgcHJpdmF0ZSB1cGRhdGVIZWFkZXIoKSB7XG4gICAgICAgIGlmICh0aGlzLnNjb3JlTGFiZWwpIHRoaXMuc2NvcmVMYWJlbC5zdHJpbmcgPSBgJHt0aGlzLnNjb3JlfWA7XG4gICAgICAgIGlmICh0aGlzLm1vdmVzTGFiZWwpIHRoaXMubW92ZXNMYWJlbC5zdHJpbmcgPSBgJHt0aGlzLm1vdmVzfWA7XG4gICAgICAgIGlmICh0aGlzLnRhcmdldExhYmVsKSB0aGlzLnRhcmdldExhYmVsLnN0cmluZyA9IGDnm67moIfvvJoke3RoaXMudGFyZ2V0fWA7XG4gICAgICAgIGlmICh0aGlzLmxldmVsTGFiZWwpIHRoaXMubGV2ZWxMYWJlbC5zdHJpbmcgPSBg56ysICR7dGhpcy5sZXZlbElkfSDlhbNgO1xuICAgIH1cblxuICAgIHByaXZhdGUgdXBkYXRlVGFyZ2V0QmFyKCkge1xuICAgICAgICBpZiAoIXRoaXMudGFyZ2V0RmlsbCkgcmV0dXJuO1xuICAgICAgICBjb25zdCBiYXJXaWR0aCA9IDM2MDtcbiAgICAgICAgY29uc3QgYmFySGVpZ2h0ID0gMTY7XG4gICAgICAgIGNvbnN0IHBjdCA9IE1hdGgubWluKDEsIHRoaXMuc2NvcmUgLyB0aGlzLnRhcmdldCk7XG4gICAgICAgIGNvbnN0IGZpbGxXaWR0aCA9IGJhcldpZHRoICogcGN0O1xuICAgICAgICB0aGlzLnRhcmdldEZpbGxHcmFwaGljcy5jbGVhcigpO1xuICAgICAgICB0aGlzLnRhcmdldEZpbGxHcmFwaGljcy5maWxsQ29sb3IgPSBuZXcgY2MuQ29sb3IoMjUxLCAxOTEsIDM2KTtcbiAgICAgICAgdGhpcy50YXJnZXRGaWxsR3JhcGhpY3MuZmlsbFJlY3QoMCwgLWJhckhlaWdodCAvIDIsIGZpbGxXaWR0aCwgYmFySGVpZ2h0KTtcbiAgICB9XG5cbiAgICBwcml2YXRlIGFzeW5jIG9uQ2VsbENsaWNrKHI6IG51bWJlciwgYzogbnVtYmVyKSB7XG4gICAgICAgIGlmICh0aGlzLmlzUHJvY2Vzc2luZyB8fCB0aGlzLmdhbWVTdGF0ZSAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgICAgIGlmICghdGhpcy5zZWxlY3RlZCkge1xuICAgICAgICAgICAgdGhpcy5zZWxlY3RlZCA9IHsgciwgYyB9O1xuICAgICAgICAgICAgdGhpcy5oaWdobGlnaHRDZWxsKHIsIGMsIHRydWUpO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgY29uc3QgcHJldiA9IHRoaXMuc2VsZWN0ZWQ7XG4gICAgICAgIHRoaXMuaGlnaGxpZ2h0Q2VsbChwcmV2LnIsIHByZXYuYywgZmFsc2UpO1xuICAgICAgICB0aGlzLnNlbGVjdGVkID0gbnVsbDtcblxuICAgICAgICBjb25zdCByb3dEaWZmID0gTWF0aC5hYnMocHJldi5yIC0gcik7XG4gICAgICAgIGNvbnN0IGNvbERpZmYgPSBNYXRoLmFicyhwcmV2LmMgLSBjKTtcbiAgICAgICAgaWYgKCEoKHJvd0RpZmYgPT09IDEgJiYgY29sRGlmZiA9PT0gMCkgfHwgKHJvd0RpZmYgPT09IDAgJiYgY29sRGlmZiA9PT0gMSkpKSB7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICBhd2FpdCB0aGlzLnN3YXBBbmRSZXNvbHZlKHByZXYsIHsgciwgYyB9KTtcbiAgICB9XG5cbiAgICBwcml2YXRlIG9uQ2VsbFRvdWNoU3RhcnQocjogbnVtYmVyLCBjOiBudW1iZXIsIGV2ZW50OiBjYy5FdmVudC5FdmVudFRvdWNoKSB7XG4gICAgICAgIGlmICh0aGlzLmlzUHJvY2Vzc2luZyB8fCB0aGlzLmdhbWVTdGF0ZSAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgICAgIHRoaXMuZHJhZ1N0YXJ0UG9zID0gZXZlbnQuZ2V0TG9jYXRpb24oKTtcbiAgICAgICAgdGhpcy5kcmFnU3RhcnRDZWxsID0geyByLCBjIH07XG4gICAgICAgIHRoaXMuZHJhZ1N3YXBwZWQgPSBmYWxzZTtcbiAgICB9XG5cbiAgICBwcml2YXRlIG9uQ2VsbFRvdWNoTW92ZShyOiBudW1iZXIsIGM6IG51bWJlciwgZXZlbnQ6IGNjLkV2ZW50LkV2ZW50VG91Y2gpIHtcbiAgICAgICAgaWYgKHRoaXMuaXNQcm9jZXNzaW5nIHx8IHRoaXMuZ2FtZVN0YXRlICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICAgICAgaWYgKCF0aGlzLmRyYWdTdGFydFBvcyB8fCAhdGhpcy5kcmFnU3RhcnRDZWxsIHx8IHRoaXMuZHJhZ1N3YXBwZWQpIHJldHVybjtcbiAgICAgICAgY29uc3QgY3VycmVudCA9IGV2ZW50LmdldExvY2F0aW9uKCk7XG4gICAgICAgIGNvbnN0IGR4ID0gY3VycmVudC54IC0gdGhpcy5kcmFnU3RhcnRQb3MueDtcbiAgICAgICAgY29uc3QgZHkgPSBjdXJyZW50LnkgLSB0aGlzLmRyYWdTdGFydFBvcy55O1xuICAgICAgICBjb25zdCB0aHJlc2hvbGQgPSAxODtcbiAgICAgICAgaWYgKE1hdGguYWJzKGR4KSA8IHRocmVzaG9sZCAmJiBNYXRoLmFicyhkeSkgPCB0aHJlc2hvbGQpIHJldHVybjtcblxuICAgICAgICBsZXQgdGFyZ2V0OiBDZWxsUG9zID0gbnVsbDtcbiAgICAgICAgaWYgKE1hdGguYWJzKGR4KSA+IE1hdGguYWJzKGR5KSkge1xuICAgICAgICAgICAgY29uc3QgZGlyID0gZHggPiAwID8gMSA6IC0xO1xuICAgICAgICAgICAgdGFyZ2V0ID0geyByOiB0aGlzLmRyYWdTdGFydENlbGwuciwgYzogdGhpcy5kcmFnU3RhcnRDZWxsLmMgKyBkaXIgfTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIGNvbnN0IGRpciA9IGR5ID4gMCA/IC0xIDogMTtcbiAgICAgICAgICAgIHRhcmdldCA9IHsgcjogdGhpcy5kcmFnU3RhcnRDZWxsLnIgKyBkaXIsIGM6IHRoaXMuZHJhZ1N0YXJ0Q2VsbC5jIH07XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoXG4gICAgICAgICAgICB0YXJnZXQuciA+PSAwICYmXG4gICAgICAgICAgICB0YXJnZXQuciA8IHRoaXMuZ3JpZFNpemUgJiZcbiAgICAgICAgICAgIHRhcmdldC5jID49IDAgJiZcbiAgICAgICAgICAgIHRhcmdldC5jIDwgdGhpcy5ncmlkU2l6ZVxuICAgICAgICApIHtcbiAgICAgICAgICAgIHRoaXMuZHJhZ1N3YXBwZWQgPSB0cnVlO1xuICAgICAgICAgICAgdGhpcy5oaWdobGlnaHRDZWxsKHRoaXMuZHJhZ1N0YXJ0Q2VsbC5yLCB0aGlzLmRyYWdTdGFydENlbGwuYywgZmFsc2UpO1xuICAgICAgICAgICAgdGhpcy5zZWxlY3RlZCA9IG51bGw7XG4gICAgICAgICAgICB0aGlzLnN3YXBBbmRSZXNvbHZlKHRoaXMuZHJhZ1N0YXJ0Q2VsbCwgdGFyZ2V0KTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHByaXZhdGUgb25DZWxsVG91Y2hFbmQocjogbnVtYmVyLCBjOiBudW1iZXIsIGV2ZW50OiBjYy5FdmVudC5FdmVudFRvdWNoKSB7XG4gICAgICAgIGlmICh0aGlzLmlzUHJvY2Vzc2luZyB8fCB0aGlzLmdhbWVTdGF0ZSAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgICAgIGlmICh0aGlzLmRyYWdTd2FwcGVkKSB7XG4gICAgICAgICAgICB0aGlzLmRyYWdTdGFydFBvcyA9IG51bGw7XG4gICAgICAgICAgICB0aGlzLmRyYWdTdGFydENlbGwgPSBudWxsO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMuZHJhZ1N0YXJ0UG9zID0gbnVsbDtcbiAgICAgICAgdGhpcy5kcmFnU3RhcnRDZWxsID0gbnVsbDtcbiAgICAgICAgdGhpcy5vbkNlbGxDbGljayhyLCBjKTtcbiAgICB9XG5cbiAgICBwcml2YXRlIGhpZ2hsaWdodENlbGwocjogbnVtYmVyLCBjOiBudW1iZXIsIGFjdGl2ZTogYm9vbGVhbikge1xuICAgICAgICBjb25zdCBub2RlID0gdGhpcy5jZWxsTm9kZXNbcl1bY107XG4gICAgICAgIG5vZGUuc2NhbGUgPSBhY3RpdmUgPyAwLjkgOiAxO1xuICAgIH1cblxuICAgIHByaXZhdGUgYXN5bmMgc3dhcEFuZFJlc29sdmUoYTogQ2VsbFBvcywgYjogQ2VsbFBvcykge1xuICAgICAgICB0aGlzLmlzUHJvY2Vzc2luZyA9IHRydWU7XG4gICAgICAgIHRoaXMuc3dhcFR5cGVzKGEsIGIpO1xuICAgICAgICB0aGlzLnVwZGF0ZUNlbGwoYS5yLCBhLmMpO1xuICAgICAgICB0aGlzLnVwZGF0ZUNlbGwoYi5yLCBiLmMpO1xuXG4gICAgICAgIGNvbnN0IG1hdGNoZXMgPSB0aGlzLmZpbmRNYXRjaGVzKCk7XG4gICAgICAgIHRoaXMubW92ZXMgLT0gMTtcbiAgICAgICAgdGhpcy51cGRhdGVIZWFkZXIoKTtcbiAgICAgICAgaWYgKG1hdGNoZXMubGVuZ3RoID4gMCkge1xuICAgICAgICAgICAgYXdhaXQgdGhpcy5wcm9jZXNzTWF0Y2hlcygpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgdGhpcy5pc1Byb2Nlc3NpbmcgPSBmYWxzZTtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLmNoZWNrR2FtZU92ZXIoKTtcbiAgICB9XG5cbiAgICBwcml2YXRlIHN3YXBUeXBlcyhhOiBDZWxsUG9zLCBiOiBDZWxsUG9zKSB7XG4gICAgICAgIGNvbnN0IHRlbXAgPSB0aGlzLmdyaWRbYS5yXVthLmNdO1xuICAgICAgICB0aGlzLmdyaWRbYS5yXVthLmNdID0gdGhpcy5ncmlkW2Iucl1bYi5jXTtcbiAgICAgICAgdGhpcy5ncmlkW2Iucl1bYi5jXSA9IHRlbXA7XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBmaW5kTWF0Y2hlcygpOiBDZWxsUG9zW10ge1xuICAgICAgICBjb25zdCBtYXRjaGVzOiBDZWxsUG9zW10gPSBbXTtcbiAgICAgICAgY29uc3QgbWFya2VkOiBib29sZWFuW11bXSA9IEFycmF5LmZyb20oeyBsZW5ndGg6IHRoaXMuZ3JpZFNpemUgfSwgKCkgPT5cbiAgICAgICAgICAgIEFycmF5LmZyb20oeyBsZW5ndGg6IHRoaXMuZ3JpZFNpemUgfSwgKCkgPT4gZmFsc2UpLFxuICAgICAgICApO1xuXG4gICAgICAgIGZvciAobGV0IHIgPSAwOyByIDwgdGhpcy5ncmlkU2l6ZTsgcisrKSB7XG4gICAgICAgICAgICBmb3IgKGxldCBjID0gMDsgYyA8IHRoaXMuZ3JpZFNpemUgLSAyOyBjKyspIHtcbiAgICAgICAgICAgICAgICBjb25zdCB0ID0gdGhpcy5ncmlkW3JdW2NdO1xuICAgICAgICAgICAgICAgIGlmICh0ID49IDAgJiYgdCA9PT0gdGhpcy5ncmlkW3JdW2MgKyAxXSAmJiB0ID09PSB0aGlzLmdyaWRbcl1bYyArIDJdKSB7XG4gICAgICAgICAgICAgICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMzsgaSsrKSBtYXJrZWRbcl1bYyArIGldID0gdHJ1ZTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBmb3IgKGxldCBjID0gMDsgYyA8IHRoaXMuZ3JpZFNpemU7IGMrKykge1xuICAgICAgICAgICAgZm9yIChsZXQgciA9IDA7IHIgPCB0aGlzLmdyaWRTaXplIC0gMjsgcisrKSB7XG4gICAgICAgICAgICAgICAgY29uc3QgdCA9IHRoaXMuZ3JpZFtyXVtjXTtcbiAgICAgICAgICAgICAgICBpZiAodCA+PSAwICYmIHQgPT09IHRoaXMuZ3JpZFtyICsgMV1bY10gJiYgdCA9PT0gdGhpcy5ncmlkW3IgKyAyXVtjXSkge1xuICAgICAgICAgICAgICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IDM7IGkrKykgbWFya2VkW3IgKyBpXVtjXSA9IHRydWU7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgZm9yIChsZXQgciA9IDA7IHIgPCB0aGlzLmdyaWRTaXplOyByKyspIHtcbiAgICAgICAgICAgIGZvciAobGV0IGMgPSAwOyBjIDwgdGhpcy5ncmlkU2l6ZTsgYysrKSB7XG4gICAgICAgICAgICAgICAgaWYgKG1hcmtlZFtyXVtjXSkgbWF0Y2hlcy5wdXNoKHsgciwgYyB9KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIHJldHVybiBtYXRjaGVzO1xuICAgIH1cblxuICAgIHByaXZhdGUgYXN5bmMgcHJvY2Vzc01hdGNoZXMoKSB7XG4gICAgICAgIGxldCBjb21ibyA9IDE7XG4gICAgICAgIHdoaWxlICh0cnVlKSB7XG4gICAgICAgICAgICBjb25zdCBtYXRjaGVzID0gdGhpcy5maW5kTWF0Y2hlcygpO1xuICAgICAgICAgICAgaWYgKG1hdGNoZXMubGVuZ3RoID09PSAwKSBicmVhaztcblxuICAgICAgICAgICAgdGhpcy5zY29yZSArPSBtYXRjaGVzLmxlbmd0aCAqIDEwICogY29tYm87XG4gICAgICAgICAgICB0aGlzLnVzZXIudG90YWxTY29yZSArPSBtYXRjaGVzLmxlbmd0aCAqIDEwICogY29tYm87XG4gICAgICAgICAgICB0aGlzLnNhdmVVc2VyKCk7XG4gICAgICAgICAgICB0aGlzLnVwZGF0ZUhlYWRlcigpO1xuICAgICAgICAgICAgdGhpcy51cGRhdGVUYXJnZXRCYXIoKTtcblxuICAgICAgICAgICAgbWF0Y2hlcy5mb3JFYWNoKChwb3MpID0+IHtcbiAgICAgICAgICAgICAgICB0aGlzLmdyaWRbcG9zLnJdW3Bvcy5jXSA9IC0xO1xuICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICB0aGlzLnJlbmRlckJvYXJkKCk7XG4gICAgICAgICAgICBhd2FpdCB0aGlzLndhaXQoMjAwKTtcblxuICAgICAgICAgICAgdGhpcy5hcHBseUdyYXZpdHkoKTtcbiAgICAgICAgICAgIHRoaXMuZmlsbEVtcHR5KCk7XG4gICAgICAgICAgICB0aGlzLnJlbmRlckJvYXJkKCk7XG4gICAgICAgICAgICBhd2FpdCB0aGlzLndhaXQoMTUwKTtcblxuICAgICAgICAgICAgY29tYm8gKz0gMTtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLmlzUHJvY2Vzc2luZyA9IGZhbHNlO1xuICAgIH1cblxuICAgIHByaXZhdGUgYXBwbHlHcmF2aXR5KCkge1xuICAgICAgICBmb3IgKGxldCBjID0gMDsgYyA8IHRoaXMuZ3JpZFNpemU7IGMrKykge1xuICAgICAgICAgICAgbGV0IHdyaXRlUm93ID0gdGhpcy5ncmlkU2l6ZSAtIDE7XG4gICAgICAgICAgICBmb3IgKGxldCByID0gdGhpcy5ncmlkU2l6ZSAtIDE7IHIgPj0gMDsgci0tKSB7XG4gICAgICAgICAgICAgICAgaWYgKHRoaXMuZ3JpZFtyXVtjXSA+PSAwKSB7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMuZ3JpZFt3cml0ZVJvd11bY10gPSB0aGlzLmdyaWRbcl1bY107XG4gICAgICAgICAgICAgICAgICAgIGlmICh3cml0ZVJvdyAhPT0gcikgdGhpcy5ncmlkW3JdW2NdID0gLTE7XG4gICAgICAgICAgICAgICAgICAgIHdyaXRlUm93IC09IDE7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBmaWxsRW1wdHkoKSB7XG4gICAgICAgIGZvciAobGV0IHIgPSAwOyByIDwgdGhpcy5ncmlkU2l6ZTsgcisrKSB7XG4gICAgICAgICAgICBmb3IgKGxldCBjID0gMDsgYyA8IHRoaXMuZ3JpZFNpemU7IGMrKykge1xuICAgICAgICAgICAgICAgIGlmICh0aGlzLmdyaWRbcl1bY10gPCAwKSB7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMuZ3JpZFtyXVtjXSA9IE1hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIHRoaXMuY2FuZHlFbW9qaXMubGVuZ3RoKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBwcml2YXRlIGNoZWNrR2FtZU92ZXIoKSB7XG4gICAgICAgIGlmICh0aGlzLm1vdmVzID4gMCkgcmV0dXJuO1xuICAgICAgICBpZiAodGhpcy5zY29yZSA+PSB0aGlzLnRhcmdldCkge1xuICAgICAgICAgICAgdGhpcy5nYW1lU3RhdGUgPSAnd29uJztcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHRoaXMuZ2FtZVN0YXRlID0gJ2xvc3QnO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMuc2hvd01vZGFsKCk7XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBzaG93TW9kYWwoKSB7XG4gICAgICAgIHRoaXMubW9kYWxSb290LmFjdGl2ZSA9IHRydWU7XG4gICAgICAgIGlmICh0aGlzLmdhbWVTdGF0ZSA9PT0gJ3dvbicpIHtcbiAgICAgICAgICAgIHRoaXMubW9kYWxUaXRsZS5zdHJpbmcgPSAn6YCa5YWz5oiQ5Yqf77yBJztcbiAgICAgICAgICAgIHRoaXMubW9kYWxUaXRsZS5ub2RlLmNvbG9yID0gbmV3IGNjLkNvbG9yKDIzNiwgNzIsIDE1Myk7XG4gICAgICAgICAgICB0aGlzLm1vZGFsUHJpbWFyeUxhYmVsLnN0cmluZyA9ICfnu6fnu60nO1xuICAgICAgICAgICAgdGhpcy5hcHBseVdpblJld2FyZHMoKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHRoaXMubW9kYWxUaXRsZS5zdHJpbmcgPSAn5q2l5pWw55So5bC9JztcbiAgICAgICAgICAgIHRoaXMubW9kYWxUaXRsZS5ub2RlLmNvbG9yID0gbmV3IGNjLkNvbG9yKDEwNywgMTE0LCAxMjgpO1xuICAgICAgICAgICAgdGhpcy5tb2RhbFByaW1hcnlMYWJlbC5zdHJpbmcgPSAn6YeN6K+VJztcbiAgICAgICAgfVxuICAgICAgICB0aGlzLm1vZGFsU2NvcmUuc3RyaW5nID0gYOacgOe7iOW+l+WIhu+8miR7dGhpcy5zY29yZX1gO1xuICAgIH1cblxuICAgIHByaXZhdGUgb25QcmltYXJ5QWN0aW9uKCkge1xuICAgICAgICBpZiAodGhpcy5nYW1lU3RhdGUgPT09ICd3b24nKSB7XG4gICAgICAgICAgICBjb25zdCBuZXh0TGV2ZWwgPSBNYXRoLm1pbih0aGlzLmxldmVsSWQgKyAxLCB0aGlzLnRvdGFsTGV2ZWxzKTtcbiAgICAgICAgICAgIHRoaXMuc3RhcnRHYW1lKG5leHRMZXZlbCk7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5zdGFydEdhbWUoKTtcbiAgICB9XG5cbiAgICBwcml2YXRlIGFwcGx5V2luUmV3YXJkcygpIHtcbiAgICAgICAgaWYgKHRoaXMucmV3YXJkQXBwbGllZCkgcmV0dXJuO1xuICAgICAgICB0aGlzLnJld2FyZEFwcGxpZWQgPSB0cnVlO1xuICAgICAgICBjb25zdCBzdGFyc0Vhcm5lZCA9XG4gICAgICAgICAgICB0aGlzLnNjb3JlID49IHRoaXMudGFyZ2V0ICogMS41ID8gMyA6IHRoaXMuc2NvcmUgPj0gdGhpcy50YXJnZXQgKiAxLjIgPyAyIDogMTtcbiAgICAgICAgdGhpcy51c2VyLnN0YXJzICs9IHN0YXJzRWFybmVkO1xuICAgICAgICB0aGlzLnVzZXIudG90YWxTY29yZSArPSB0aGlzLnNjb3JlO1xuICAgICAgICB0aGlzLnVzZXIudW5sb2NrZWRMZXZlbHMgPSBNYXRoLm1heCh0aGlzLnVzZXIudW5sb2NrZWRMZXZlbHMsIHRoaXMubGV2ZWxJZCArIDEpO1xuICAgICAgICB0aGlzLnVzZXIubGV2ZWxTdGFyc1t0aGlzLmxldmVsSWQgLSAxXSA9IE1hdGgubWF4KFxuICAgICAgICAgICAgdGhpcy51c2VyLmxldmVsU3RhcnNbdGhpcy5sZXZlbElkIC0gMV0sXG4gICAgICAgICAgICBzdGFyc0Vhcm5lZCxcbiAgICAgICAgKTtcbiAgICAgICAgdGhpcy51c2VyLmxldmVsID0gMSArIE1hdGguZmxvb3IodGhpcy51c2VyLnN0YXJzIC8gNSk7XG4gICAgICAgIHRoaXMuc2F2ZVVzZXIoKTtcbiAgICB9XG5cbiAgICBwcml2YXRlIGxvYWRVc2VyKCkge1xuICAgICAgICBjb25zdCByYXcgPSBjYy5zeXMubG9jYWxTdG9yYWdlLmdldEl0ZW0odGhpcy5zdG9yYWdlS2V5KTtcbiAgICAgICAgaWYgKHJhdykge1xuICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICB0aGlzLnVzZXIgPSBKU09OLnBhcnNlKHJhdyk7XG4gICAgICAgICAgICAgICAgaWYgKCF0aGlzLnVzZXIubGV2ZWxTdGFycyB8fCB0aGlzLnVzZXIubGV2ZWxTdGFycy5sZW5ndGggIT09IHRoaXMudG90YWxMZXZlbHMpIHtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy51c2VyLmxldmVsU3RhcnMgPSBBcnJheS5mcm9tKHsgbGVuZ3RoOiB0aGlzLnRvdGFsTGV2ZWxzIH0sICgpID0+IDApO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgICAgICAgICAgICBjYy53YXJuKCdGYWlsZWQgdG8gcGFyc2UgdXNlciBkYXRhJywgZXJyKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICB0aGlzLnVzZXIgPSB7XG4gICAgICAgICAgICBuYW1lOiAn57OW5p6c546p5a62JyxcbiAgICAgICAgICAgIGF2YXRhckluZGV4OiAwLFxuICAgICAgICAgICAgbGV2ZWw6IDEsXG4gICAgICAgICAgICBzdGFyczogMCxcbiAgICAgICAgICAgIHRvdGFsU2NvcmU6IDAsXG4gICAgICAgICAgICB1bmxvY2tlZExldmVsczogMSxcbiAgICAgICAgICAgIGxldmVsU3RhcnM6IEFycmF5LmZyb20oeyBsZW5ndGg6IHRoaXMudG90YWxMZXZlbHMgfSwgKCkgPT4gMCksXG4gICAgICAgIH07XG4gICAgICAgIHRoaXMuc2F2ZVVzZXIoKTtcbiAgICB9XG5cbiAgICBwcml2YXRlIHNhdmVVc2VyKCkge1xuICAgICAgICBjYy5zeXMubG9jYWxTdG9yYWdlLnNldEl0ZW0odGhpcy5zdG9yYWdlS2V5LCBKU09OLnN0cmluZ2lmeSh0aGlzLnVzZXIpKTtcbiAgICB9XG5cbiAgICBwcml2YXRlIHJlc2V0VXNlcigpIHtcbiAgICAgICAgY2Muc3lzLmxvY2FsU3RvcmFnZS5yZW1vdmVJdGVtKHRoaXMuc3RvcmFnZUtleSk7XG4gICAgICAgIHRoaXMubG9hZFVzZXIoKTtcbiAgICAgICAgdGhpcy5sZXZlbElkID0gMTtcbiAgICAgICAgdGhpcy5zaG93SG9tZSgpO1xuICAgIH1cblxuICAgIHByaXZhdGUgdXBkYXRlVXNlclVJKCkge1xuICAgICAgICBpZiAodGhpcy5tYXBVc2VyTmFtZSkgdGhpcy5tYXBVc2VyTmFtZS5zdHJpbmcgPSB0aGlzLnVzZXIubmFtZTtcbiAgICAgICAgaWYgKHRoaXMubWFwVXNlckxldmVsKSB0aGlzLm1hcFVzZXJMZXZlbC5zdHJpbmcgPSBg562J57qnICR7dGhpcy51c2VyLmxldmVsfWA7XG4gICAgICAgIGlmICh0aGlzLm1hcFVzZXJTdGFycykgdGhpcy5tYXBVc2VyU3RhcnMuc3RyaW5nID0gYOKtkCAke3RoaXMudXNlci5zdGFyc31gO1xuICAgICAgICBpZiAodGhpcy5tYXBVc2VyU2NvcmUpIHRoaXMubWFwVXNlclNjb3JlLnN0cmluZyA9IGDwn42tICR7dGhpcy51c2VyLnRvdGFsU2NvcmV9YDtcbiAgICAgICAgdGhpcy51cGRhdGVBdmF0YXJEaXNwbGF5KCk7XG4gICAgICAgIHRoaXMudXBkYXRlTGV2ZWxCdXR0b25zKCk7XG5cbiAgICAgICAgaWYgKHRoaXMucHJvZmlsZU5hbWUpIHRoaXMucHJvZmlsZU5hbWUuc3RyaW5nID0gdGhpcy51c2VyLm5hbWU7XG4gICAgICAgIGlmICh0aGlzLnByb2ZpbGVMZXZlbCkgdGhpcy5wcm9maWxlTGV2ZWwuc3RyaW5nID0gYOezluaenOWkp+W4iCBMdi4ke3RoaXMudXNlci5sZXZlbH1gO1xuICAgICAgICBpZiAodGhpcy5wcm9maWxlU3RhcnMpIHRoaXMucHJvZmlsZVN0YXJzLnN0cmluZyA9IGDirZAgJHt0aGlzLnVzZXIuc3RhcnN9YDtcbiAgICAgICAgaWYgKHRoaXMucHJvZmlsZVNjb3JlKSB0aGlzLnByb2ZpbGVTY29yZS5zdHJpbmcgPSBgJHt0aGlzLnVzZXIudG90YWxTY29yZX1gO1xuICAgICAgICBpZiAodGhpcy5wcm9maWxlTGV2ZWxzKSB0aGlzLnByb2ZpbGVMZXZlbHMuc3RyaW5nID0gYCR7TWF0aC5tYXgoMCwgdGhpcy51c2VyLnVubG9ja2VkTGV2ZWxzIC0gMSl9YDtcbiAgICB9XG5cbiAgICBwcml2YXRlIGhhbmRsZUF2YXRhclRhcCgpIHtcbiAgICAgICAgdGhpcy5yZXF1ZXN0V2VDaGF0UHJvZmlsZSgpO1xuICAgICAgICB0aGlzLnNob3dQcm9maWxlKCk7XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBoYW5kbGVQbGF5KCkge1xuICAgICAgICBpZiAodHlwZW9mIHd4ICE9PSAndW5kZWZpbmVkJyAmJiB0eXBlb2Ygd3gubG9naW4gPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgICAgIHd4LmxvZ2luKHtcbiAgICAgICAgICAgICAgICBzdWNjZXNzOiAoKSA9PiB0aGlzLnNob3dNYXAoKSxcbiAgICAgICAgICAgICAgICBmYWlsOiAoKSA9PiB0aGlzLnNob3dNYXAoKSxcbiAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMuc2hvd01hcCgpO1xuICAgIH1cblxuICAgIHByaXZhdGUgdXBkYXRlQXZhdGFyRGlzcGxheSgpIHtcbiAgICAgICAgY29uc3QgZmFsbGJhY2tFbW9qaSA9IHRoaXMuYXZhdGFyRW1vamlzW3RoaXMudXNlci5hdmF0YXJJbmRleF07XG4gICAgICAgIGlmICh0aGlzLm1hcEF2YXRhckxhYmVsKSB0aGlzLm1hcEF2YXRhckxhYmVsLnN0cmluZyA9IGZhbGxiYWNrRW1vamk7XG5cbiAgICAgICAgaWYgKHRoaXMudXNlci5hdmF0YXJVcmwpIHtcbiAgICAgICAgICAgIHRoaXMubG9hZFJlbW90ZUF2YXRhcih0aGlzLnVzZXIuYXZhdGFyVXJsLCAoc3ByaXRlRnJhbWUpID0+IHtcbiAgICAgICAgICAgICAgICBpZiAodGhpcy5tYXBBdmF0YXJTcHJpdGUpIHtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5tYXBBdmF0YXJTcHJpdGUuc3ByaXRlRnJhbWUgPSBzcHJpdGVGcmFtZTtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5tYXBBdmF0YXJMYWJlbC5ub2RlLm9wYWNpdHkgPSAwO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBpZiAodGhpcy5wcm9maWxlQXZhdGFyU3ByaXRlKSB7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMucHJvZmlsZUF2YXRhclNwcml0ZS5zcHJpdGVGcmFtZSA9IHNwcml0ZUZyYW1lO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH0pO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgaWYgKHRoaXMubWFwQXZhdGFyTGFiZWwpIHRoaXMubWFwQXZhdGFyTGFiZWwubm9kZS5vcGFjaXR5ID0gMjU1O1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgcHJpdmF0ZSByZXF1ZXN0V2VDaGF0UHJvZmlsZSgpIHtcbiAgICAgICAgaWYgKHR5cGVvZiB3eCA9PT0gJ3VuZGVmaW5lZCcpIHJldHVybjtcblxuICAgICAgICBpZiAodHlwZW9mIHd4LmxvZ2luICE9PSAnZnVuY3Rpb24nKSByZXR1cm47XG5cbiAgICAgICAgd3gubG9naW4oe1xuICAgICAgICAgICAgc3VjY2VzczogKCkgPT4ge1xuICAgICAgICAgICAgICAgIGlmICh0eXBlb2Ygd3guZ2V0VXNlclByb2ZpbGUgPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgICAgICAgICAgICAgd3guZ2V0VXNlclByb2ZpbGUoe1xuICAgICAgICAgICAgICAgICAgICAgICAgZGVzYzogJ+iOt+WPluS9oOeahOWktOWDj+WSjOaYteensOeUqOS6juWxleekuicsXG4gICAgICAgICAgICAgICAgICAgICAgICBzdWNjZXNzOiAocmVzOiBhbnkpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBjb25zdCBpbmZvID0gcmVzLnVzZXJJbmZvIHx8IHt9O1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlmIChpbmZvLm5pY2tOYW1lKSB0aGlzLnVzZXIubmFtZSA9IGluZm8ubmlja05hbWU7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgaWYgKGluZm8uYXZhdGFyVXJsKSB0aGlzLnVzZXIuYXZhdGFyVXJsID0gaW5mby5hdmF0YXJVcmw7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgdGhpcy5zYXZlVXNlcigpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMudXBkYXRlVXNlclVJKCk7XG4gICAgICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgICAgICAgZmFpbDogKCkgPT4ge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIC8vIFVzZXIgZGVjbGluZWQgb3Igbm90IHN1cHBvcnRlZC5cbiAgICAgICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgaWYgKHR5cGVvZiB3eC5nZXRVc2VySW5mbyA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICAgICAgICAgICAgICB3eC5nZXRVc2VySW5mbyh7XG4gICAgICAgICAgICAgICAgICAgICAgICB3aXRoQ3JlZGVudGlhbHM6IGZhbHNlLFxuICAgICAgICAgICAgICAgICAgICAgICAgc3VjY2VzczogKHJlczogYW55KSA9PiB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgY29uc3QgaW5mbyA9IHJlcy51c2VySW5mbyB8fCB7fTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAoaW5mby5uaWNrTmFtZSkgdGhpcy51c2VyLm5hbWUgPSBpbmZvLm5pY2tOYW1lO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlmIChpbmZvLmF2YXRhclVybCkgdGhpcy51c2VyLmF2YXRhclVybCA9IGluZm8uYXZhdGFyVXJsO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMuc2F2ZVVzZXIoKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB0aGlzLnVwZGF0ZVVzZXJVSSgpO1xuICAgICAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgICAgICAgIGZhaWw6ICgpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAvLyBVc2VyIGRlY2xpbmVkIG9yIG5vdCBzdXBwb3J0ZWQuXG4gICAgICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAgZmFpbDogKCkgPT4ge1xuICAgICAgICAgICAgICAgIC8vIGxvZ2luIGZhaWxlZFxuICAgICAgICAgICAgfSxcbiAgICAgICAgfSk7XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBsb2FkUmVtb3RlQXZhdGFyKHVybDogc3RyaW5nLCBvbkNvbXBsZXRlOiAoZnJhbWU6IGNjLlNwcml0ZUZyYW1lKSA9PiB2b2lkKSB7XG4gICAgICAgIGNjLmxvYWRlci5sb2FkKFxuICAgICAgICAgICAgeyB1cmwsIHR5cGU6ICdwbmcnIH0sXG4gICAgICAgICAgICAoZXJyOiBFcnJvciwgdGV4dHVyZTogY2MuVGV4dHVyZTJEKSA9PiB7XG4gICAgICAgICAgICAgICAgaWYgKGVyciB8fCAhdGV4dHVyZSkgcmV0dXJuO1xuICAgICAgICAgICAgICAgIGNvbnN0IGZyYW1lID0gbmV3IGNjLlNwcml0ZUZyYW1lKHRleHR1cmUpO1xuICAgICAgICAgICAgICAgIG9uQ29tcGxldGUoZnJhbWUpO1xuICAgICAgICAgICAgfSxcbiAgICAgICAgKTtcbiAgICB9XG5cbiAgICBwcml2YXRlIGdldFRvcEluc2V0KCk6IG51bWJlciB7XG4gICAgICAgIGlmICh0eXBlb2Ygd3ggPT09ICd1bmRlZmluZWQnKSByZXR1cm4gMDtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgIGlmICh0eXBlb2Ygd3guZ2V0TWVudUJ1dHRvbkJvdW5kaW5nQ2xpZW50UmVjdCAhPT0gJ2Z1bmN0aW9uJykgcmV0dXJuIDA7XG4gICAgICAgICAgICBpZiAodHlwZW9mIHd4LmdldFN5c3RlbUluZm9TeW5jICE9PSAnZnVuY3Rpb24nKSByZXR1cm4gMDtcbiAgICAgICAgICAgIGNvbnN0IHJlY3QgPSB3eC5nZXRNZW51QnV0dG9uQm91bmRpbmdDbGllbnRSZWN0KCk7XG4gICAgICAgICAgICBjb25zdCBmcmFtZSA9IGNjLnZpZXcuZ2V0RnJhbWVTaXplKCk7XG4gICAgICAgICAgICBjb25zdCBzY2FsZSA9XG4gICAgICAgICAgICAgICAgZnJhbWUuaGVpZ2h0ID4gMCA/IHRoaXMubm9kZS5nZXRDb250ZW50U2l6ZSgpLmhlaWdodCAvIGZyYW1lLmhlaWdodCA6IDE7XG4gICAgICAgICAgICBjb25zdCBpbnNldFB4ID0gTWF0aC5tYXgoMCwgcmVjdC5ib3R0b20gKyA4KTtcbiAgICAgICAgICAgIHJldHVybiBpbnNldFB4ICogc2NhbGU7XG4gICAgICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgICAgICAgcmV0dXJuIDA7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBwcml2YXRlIHVwZGF0ZUxldmVsQnV0dG9ucygpIHtcbiAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCB0aGlzLnRvdGFsTGV2ZWxzOyBpKyspIHtcbiAgICAgICAgICAgIGNvbnN0IG5vZGUgPSB0aGlzLmxldmVsQnV0dG9uc1tpXTtcbiAgICAgICAgICAgIGNvbnN0IGxhYmVsID0gdGhpcy5sZXZlbEJ1dHRvbkxhYmVsc1tpXTtcbiAgICAgICAgICAgIGNvbnN0IHN0YXJzTGFiZWwgPSB0aGlzLmxldmVsU3RhcnNMYWJlbHNbaV07XG4gICAgICAgICAgICBpZiAoIW5vZGUgfHwgIWxhYmVsKSBjb250aW51ZTtcbiAgICAgICAgICAgIGNvbnN0IGxldmVsID0gaSArIDE7XG4gICAgICAgICAgICBjb25zdCB1bmxvY2tlZCA9IGxldmVsIDw9IHRoaXMudXNlci51bmxvY2tlZExldmVscztcbiAgICAgICAgICAgIG5vZGUub3BhY2l0eSA9IHVubG9ja2VkID8gMjU1IDogMTIwO1xuICAgICAgICAgICAgbGFiZWwubm9kZS5jb2xvciA9IHVubG9ja2VkID8gbmV3IGNjLkNvbG9yKDI1NSwgMjU1LCAyNTUpIDogbmV3IGNjLkNvbG9yKDEwNywgMTE0LCAxMjgpO1xuICAgICAgICAgICAgaWYgKHN0YXJzTGFiZWwpIHtcbiAgICAgICAgICAgICAgICBjb25zdCBzdGFyQ291bnQgPSB0aGlzLnVzZXIubGV2ZWxTdGFyc1tpXSB8fCAwO1xuICAgICAgICAgICAgICAgIHN0YXJzTGFiZWwuc3RyaW5nID0gc3RhckNvdW50ID4gMCA/ICfirZAnLnJlcGVhdChzdGFyQ291bnQpIDogJyc7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBwcml2YXRlIHdhaXQobXM6IG51bWJlcikge1xuICAgICAgICByZXR1cm4gbmV3IFByb21pc2U8dm9pZD4oKHJlc29sdmUpID0+IHtcbiAgICAgICAgICAgIHRoaXMuc2NoZWR1bGVPbmNlKCgpID0+IHJlc29sdmUoKSwgbXMgLyAxMDAwKTtcbiAgICAgICAgfSk7XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBjcmVhdGVSZWN0Tm9kZShwYXJlbnQ6IGNjLk5vZGUsIHNpemU6IGNjLlNpemUsIGNvbG9yOiBjYy5Db2xvciwgbmFtZTogc3RyaW5nKSB7XG4gICAgICAgIGNvbnN0IG5vZGUgPSBuZXcgY2MuTm9kZShuYW1lKTtcbiAgICAgICAgbm9kZS5wYXJlbnQgPSBwYXJlbnQ7XG4gICAgICAgIG5vZGUuc2V0Q29udGVudFNpemUoc2l6ZSk7XG4gICAgICAgIGNvbnN0IGdyYXBoaWNzID0gbm9kZS5hZGRDb21wb25lbnQoY2MuR3JhcGhpY3MpO1xuICAgICAgICBncmFwaGljcy5maWxsQ29sb3IgPSBjb2xvcjtcbiAgICAgICAgZ3JhcGhpY3MuZmlsbFJlY3QoLXNpemUud2lkdGggLyAyLCAtc2l6ZS5oZWlnaHQgLyAyLCBzaXplLndpZHRoLCBzaXplLmhlaWdodCk7XG4gICAgICAgIHJldHVybiBub2RlO1xuICAgIH1cblxuICAgIHByaXZhdGUgY3JlYXRlTGFiZWxOb2RlKHBhcmVudDogY2MuTm9kZSwgdGV4dDogc3RyaW5nLCBmb250U2l6ZTogbnVtYmVyLCBjb2xvcjogY2MuQ29sb3IpIHtcbiAgICAgICAgY29uc3Qgbm9kZSA9IG5ldyBjYy5Ob2RlKCdMYWJlbCcpO1xuICAgICAgICBub2RlLnBhcmVudCA9IHBhcmVudDtcbiAgICAgICAgY29uc3QgbGFiZWwgPSBub2RlLmFkZENvbXBvbmVudChjYy5MYWJlbCk7XG4gICAgICAgIGxhYmVsLnN0cmluZyA9IHRleHQ7XG4gICAgICAgIGxhYmVsLmZvbnRTaXplID0gZm9udFNpemU7XG4gICAgICAgIGxhYmVsLmxpbmVIZWlnaHQgPSBNYXRoLnJvdW5kKGZvbnRTaXplICogMS4yKTtcbiAgICAgICAgbGFiZWwuaG9yaXpvbnRhbEFsaWduID0gY2MuTGFiZWwuSG9yaXpvbnRhbEFsaWduLkNFTlRFUjtcbiAgICAgICAgbGFiZWwudmVydGljYWxBbGlnbiA9IGNjLkxhYmVsLlZlcnRpY2FsQWxpZ24uQ0VOVEVSO1xuICAgICAgICBsYWJlbC5ub2RlLmNvbG9yID0gY29sb3I7XG4gICAgICAgIHJldHVybiBsYWJlbDtcbiAgICB9XG5cbiAgICBwcml2YXRlIGNyZWF0ZUNpcmNsZUJ1dHRvbihwYXJlbnQ6IGNjLk5vZGUsIGRpYW1ldGVyOiBudW1iZXIsIGNvbG9yOiBjYy5Db2xvciwgdGV4dDogc3RyaW5nKSB7XG4gICAgICAgIGNvbnN0IG5vZGUgPSBuZXcgY2MuTm9kZSgnQ2lyY2xlQnV0dG9uJyk7XG4gICAgICAgIG5vZGUucGFyZW50ID0gcGFyZW50O1xuICAgICAgICBub2RlLnNldENvbnRlbnRTaXplKGRpYW1ldGVyLCBkaWFtZXRlcik7XG4gICAgICAgIGNvbnN0IGdyYXBoaWNzID0gbm9kZS5hZGRDb21wb25lbnQoY2MuR3JhcGhpY3MpO1xuICAgICAgICBncmFwaGljcy5maWxsQ29sb3IgPSBjb2xvcjtcbiAgICAgICAgZ3JhcGhpY3MuY2lyY2xlKDAsIDAsIGRpYW1ldGVyIC8gMik7XG4gICAgICAgIGdyYXBoaWNzLmZpbGwoKTtcblxuICAgICAgICBjb25zdCBsYWJlbCA9IHRoaXMuY3JlYXRlTGFiZWxOb2RlKG5vZGUsIHRleHQsIDIwLCBuZXcgY2MuQ29sb3IoMjU1LCAyNTUsIDI1NSkpO1xuICAgICAgICBsYWJlbC5ub2RlLnNldFBvc2l0aW9uKDAsIDApO1xuICAgICAgICByZXR1cm4geyBub2RlLCBsYWJlbCB9O1xuICAgIH1cblxuICAgIHByaXZhdGUgY3JlYXRlTWFwVUkoKSB7XG4gICAgICAgIGNvbnN0IHNpemUgPSB0aGlzLm5vZGUuZ2V0Q29udGVudFNpemUoKTtcbiAgICAgICAgY29uc3QgdG9wWSA9IHNpemUuaGVpZ2h0IC8gMiAtIHRoaXMudG9wSW5zZXQ7XG4gICAgICAgIGNvbnN0IGJvdHRvbVkgPSAtc2l6ZS5oZWlnaHQgLyAyO1xuICAgICAgICBjb25zdCBlZGdlWCA9IHNpemUud2lkdGggLyAyIC0gOTA7XG4gICAgICAgIHRoaXMubWFwUm9vdCA9IG5ldyBjYy5Ob2RlKCdNYXBSb290Jyk7XG4gICAgICAgIHRoaXMubWFwUm9vdC5zZXRDb250ZW50U2l6ZShzaXplKTtcbiAgICAgICAgdGhpcy5tYXBSb290LnBhcmVudCA9IHRoaXMubm9kZTtcblxuICAgICAgICBjb25zdCBiZyA9IHRoaXMuY3JlYXRlUmVjdE5vZGUodGhpcy5tYXBSb290LCBzaXplLCBuZXcgY2MuQ29sb3IoMTkxLCAyMTksIDI1NCksICdNYXBCZycpO1xuICAgICAgICBiZy5vcGFjaXR5ID0gMjQwO1xuICAgICAgICBjb25zdCBiZ0dsb3cgPSB0aGlzLmNyZWF0ZVJlY3ROb2RlKHRoaXMubWFwUm9vdCwgc2l6ZSwgbmV3IGNjLkNvbG9yKDI1MywgMTg2LCAyMzApLCAnTWFwQmdHbG93Jyk7XG4gICAgICAgIGJnR2xvdy5vcGFjaXR5ID0gNzA7XG5cbiAgICAgICAgY29uc3QgaGVhZGVyID0gbmV3IGNjLk5vZGUoJ01hcEhlYWRlcicpO1xuICAgICAgICBoZWFkZXIucGFyZW50ID0gdGhpcy5tYXBSb290O1xuICAgICAgICBoZWFkZXIuc2V0UG9zaXRpb24oMCwgdG9wWSAtIDYwKTtcblxuICAgICAgICBjb25zdCBhdmF0YXJOb2RlID0gdGhpcy5jcmVhdGVDaXJjbGVCdXR0b24oaGVhZGVyLCA1MiwgbmV3IGNjLkNvbG9yKDI1NSwgMjU1LCAyNTUpLCAnJyk7XG4gICAgICAgIGF2YXRhck5vZGUubm9kZS5zZXRQb3NpdGlvbigtZWRnZVgsIDApO1xuICAgICAgICBhdmF0YXJOb2RlLmxhYmVsLmZvbnRTaXplID0gMjI7XG4gICAgICAgIGF2YXRhck5vZGUubGFiZWwubm9kZS5jb2xvciA9IG5ldyBjYy5Db2xvcigyMzYsIDcyLCAxNTMpO1xuICAgICAgICB0aGlzLm1hcEF2YXRhckxhYmVsID0gYXZhdGFyTm9kZS5sYWJlbDtcbiAgICAgICAgYXZhdGFyTm9kZS5ub2RlLm9uKGNjLk5vZGUuRXZlbnRUeXBlLlRPVUNIX0VORCwgKCkgPT4gdGhpcy5oYW5kbGVBdmF0YXJUYXAoKSk7XG4gICAgICAgIHRoaXMubWFwQXZhdGFyRmFsbGJhY2sgPSBhdmF0YXJOb2RlLm5vZGU7XG4gICAgICAgIHRoaXMubWFwQXZhdGFyU3ByaXRlID0gYXZhdGFyTm9kZS5ub2RlLmFkZENvbXBvbmVudChjYy5TcHJpdGUpO1xuXG4gICAgICAgIHRoaXMubWFwVXNlckxldmVsID0gdGhpcy5jcmVhdGVMYWJlbE5vZGUoaGVhZGVyLCAn562J57qnIDEnLCAxNCwgbmV3IGNjLkNvbG9yKDI1NSwgMjU1LCAyNTUpKTtcbiAgICAgICAgdGhpcy5tYXBVc2VyTGV2ZWwubm9kZS5zZXRQb3NpdGlvbigtZWRnZVggKyA2MCwgMTApO1xuICAgICAgICB0aGlzLm1hcFVzZXJOYW1lID0gdGhpcy5jcmVhdGVMYWJlbE5vZGUoaGVhZGVyLCAn57OW5p6c546p5a62JywgMTYsIG5ldyBjYy5Db2xvcigyNTUsIDI1NSwgMjU1KSk7XG4gICAgICAgIHRoaXMubWFwVXNlck5hbWUubm9kZS5zZXRQb3NpdGlvbigtZWRnZVggKyA2MCwgLTEyKTtcblxuICAgICAgICB0aGlzLm1hcFVzZXJTdGFycyA9IHRoaXMuY3JlYXRlTGFiZWxOb2RlKGhlYWRlciwgJ+KtkCAwJywgMTQsIG5ldyBjYy5Db2xvcigyNTUsIDI1NSwgMjU1KSk7XG4gICAgICAgIHRoaXMubWFwVXNlclN0YXJzLm5vZGUuc2V0UG9zaXRpb24oZWRnZVggLSAxMCwgMTIpO1xuICAgICAgICB0aGlzLm1hcFVzZXJTY29yZSA9IHRoaXMuY3JlYXRlTGFiZWxOb2RlKGhlYWRlciwgJ/Cfja0gMCcsIDE0LCBuZXcgY2MuQ29sb3IoMjU1LCAyNTUsIDI1NSkpO1xuICAgICAgICB0aGlzLm1hcFVzZXJTY29yZS5ub2RlLnNldFBvc2l0aW9uKGVkZ2VYIC0gMTAsIC0xMik7XG5cbiAgICAgICAgY29uc3QgcHJvZmlsZUJ0biA9IHRoaXMuY3JlYXRlUmVjdE5vZGUodGhpcy5tYXBSb290LCBuZXcgY2MuU2l6ZSg4OCwgMzIpLCBuZXcgY2MuQ29sb3IoMjU1LCAyNTUsIDI1NSksICdQcm9maWxlQnRuJyk7XG4gICAgICAgIHByb2ZpbGVCdG4uc2V0UG9zaXRpb24oZWRnZVgsIHRvcFkgLSA2MCk7XG4gICAgICAgIHByb2ZpbGVCdG4ub3BhY2l0eSA9IDIwMDtcbiAgICAgICAgcHJvZmlsZUJ0bi5vbihjYy5Ob2RlLkV2ZW50VHlwZS5UT1VDSF9FTkQsICgpID0+IHRoaXMuc2hvd1Byb2ZpbGUoKSk7XG4gICAgICAgIGNvbnN0IHByb2ZpbGVMYWJlbCA9IHRoaXMuY3JlYXRlTGFiZWxOb2RlKHByb2ZpbGVCdG4sICfkuKrkurrkuK3lv4MnLCAxMiwgbmV3IGNjLkNvbG9yKDIzNiwgNzIsIDE1MykpO1xuICAgICAgICBwcm9maWxlTGFiZWwubm9kZS5zZXRQb3NpdGlvbigwLCAwKTtcblxuICAgICAgICBjb25zdCBzY3JvbGxSb290ID0gbmV3IGNjLk5vZGUoJ01hcFNjcm9sbCcpO1xuICAgICAgICBzY3JvbGxSb290LnBhcmVudCA9IHRoaXMubWFwUm9vdDtcbiAgICAgICAgY29uc3QgZm9vdGVyWSA9IGJvdHRvbVkgKyA2MDtcbiAgICAgICAgY29uc3QgaGVhZGVyWSA9IHRvcFkgLSA2MDtcbiAgICAgICAgY29uc3Qgc2Nyb2xsSGVpZ2h0ID0gTWF0aC5tYXgoMzAwLCBoZWFkZXJZIC0gZm9vdGVyWSAtIDQwKTtcbiAgICAgICAgc2Nyb2xsUm9vdC5zZXRDb250ZW50U2l6ZShzaXplLndpZHRoLCBzY3JvbGxIZWlnaHQpO1xuICAgICAgICBzY3JvbGxSb290LnNldFBvc2l0aW9uKDAsIGZvb3RlclkgKyBzY3JvbGxIZWlnaHQgLyAyICsgMTApO1xuICAgICAgICBjb25zdCBzY3JvbGxNYXNrID0gc2Nyb2xsUm9vdC5hZGRDb21wb25lbnQoY2MuTWFzayk7XG4gICAgICAgIHNjcm9sbE1hc2sudHlwZSA9IGNjLk1hc2suVHlwZS5SRUNUO1xuXG4gICAgICAgIHRoaXMubWFwU2Nyb2xsVmlldyA9IHNjcm9sbFJvb3QuYWRkQ29tcG9uZW50KGNjLlNjcm9sbFZpZXcpO1xuICAgICAgICB0aGlzLm1hcFNjcm9sbFZpZXcuaG9yaXpvbnRhbCA9IGZhbHNlO1xuICAgICAgICB0aGlzLm1hcFNjcm9sbFZpZXcudmVydGljYWwgPSB0cnVlO1xuICAgICAgICB0aGlzLm1hcFNjcm9sbFZpZXcuaW5lcnRpYSA9IHRydWU7XG4gICAgICAgIHRoaXMubWFwU2Nyb2xsVmlldy5icmFrZSA9IDAuNTtcblxuICAgICAgICB0aGlzLm1hcFNjcm9sbENvbnRlbnQgPSBuZXcgY2MuTm9kZSgnTWFwQ29udGVudCcpO1xuICAgICAgICB0aGlzLm1hcFNjcm9sbENvbnRlbnQucGFyZW50ID0gc2Nyb2xsUm9vdDtcbiAgICAgICAgdGhpcy5tYXBTY3JvbGxDb250ZW50LnNldEFuY2hvclBvaW50KDAuNSwgMSk7XG4gICAgICAgIGNvbnN0IGNvbnRlbnRIZWlnaHQgPSAxNDAwO1xuICAgICAgICB0aGlzLm1hcFNjcm9sbENvbnRlbnQuc2V0Q29udGVudFNpemUoc2l6ZS53aWR0aCwgY29udGVudEhlaWdodCk7XG4gICAgICAgIHRoaXMubWFwU2Nyb2xsQ29udGVudC5zZXRQb3NpdGlvbigwLCBzY3JvbGxSb290LmhlaWdodCAvIDIpO1xuICAgICAgICB0aGlzLm1hcFNjcm9sbFZpZXcuY29udGVudCA9IHRoaXMubWFwU2Nyb2xsQ29udGVudDtcblxuICAgICAgICBjb25zdCBwYXRoID0gdGhpcy5tYXBTY3JvbGxDb250ZW50LmFkZENvbXBvbmVudChjYy5HcmFwaGljcyk7XG4gICAgICAgIHBhdGguc3Ryb2tlQ29sb3IgPSBuZXcgY2MuQ29sb3IoMjU1LCAyNTUsIDI1NSk7XG4gICAgICAgIHBhdGgubGluZVdpZHRoID0gODtcbiAgICAgICAgcGF0aC5saW5lQ2FwID0gY2MuR3JhcGhpY3MuTGluZUNhcC5ST1VORDtcblxuICAgICAgICBjb25zdCBsZXZlbFJvb3QgPSBuZXcgY2MuTm9kZSgnTGV2ZWxSb290Jyk7XG4gICAgICAgIGxldmVsUm9vdC5wYXJlbnQgPSB0aGlzLm1hcFNjcm9sbENvbnRlbnQ7XG4gICAgICAgIGxldmVsUm9vdC5zZXRQb3NpdGlvbigwLCAtODApO1xuXG4gICAgICAgIGNvbnN0IHNwYWNpbmdZID0gMTIwO1xuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHRoaXMudG90YWxMZXZlbHM7IGkrKykge1xuICAgICAgICAgICAgY29uc3Qgd2F2ZU9mZnNldCA9IE1hdGguc2luKGkgKiAwLjgpICogMTgwO1xuICAgICAgICAgICAgY29uc3QgeSA9IC1pICogc3BhY2luZ1k7XG4gICAgICAgICAgICBpZiAoaSA9PT0gMCkge1xuICAgICAgICAgICAgICAgIHBhdGgubW92ZVRvKHdhdmVPZmZzZXQsIHkpO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICBwYXRoLmxpbmVUbyh3YXZlT2Zmc2V0LCB5KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGNvbnN0IGJ0biA9IHRoaXMuY3JlYXRlQ2lyY2xlQnV0dG9uKGxldmVsUm9vdCwgNjYsIG5ldyBjYy5Db2xvcigyNDQsIDExNCwgMTgyKSwgYCR7aSArIDF9YCk7XG4gICAgICAgICAgICBjb25zdCBub2RlID0gYnRuLm5vZGU7XG4gICAgICAgICAgICBub2RlLnNldFBvc2l0aW9uKHdhdmVPZmZzZXQsIHkpO1xuICAgICAgICAgICAgbm9kZS5vbihjYy5Ob2RlLkV2ZW50VHlwZS5UT1VDSF9FTkQsICgpID0+IHtcbiAgICAgICAgICAgICAgICBpZiAoaSArIDEgPD0gdGhpcy51c2VyLnVubG9ja2VkTGV2ZWxzKSB7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMuc3RhcnRHYW1lKGkgKyAxKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIHRoaXMubGV2ZWxCdXR0b25zW2ldID0gbm9kZTtcbiAgICAgICAgICAgIHRoaXMubGV2ZWxCdXR0b25MYWJlbHNbaV0gPSBidG4ubGFiZWw7XG4gICAgICAgICAgICBjb25zdCBzdGFyc0xhYmVsID0gdGhpcy5jcmVhdGVMYWJlbE5vZGUobm9kZSwgJycsIDEyLCBuZXcgY2MuQ29sb3IoMjU1LCAyNTUsIDI1NSkpO1xuICAgICAgICAgICAgc3RhcnNMYWJlbC5ub2RlLnNldFBvc2l0aW9uKDAsIC0zMCk7XG4gICAgICAgICAgICB0aGlzLmxldmVsU3RhcnNMYWJlbHNbaV0gPSBzdGFyc0xhYmVsO1xuXG4gICAgICAgICAgICBjb25zdCByaW5nID0gbm9kZS5hZGRDb21wb25lbnQoY2MuR3JhcGhpY3MpO1xuICAgICAgICAgICAgcmluZy5saW5lV2lkdGggPSA0O1xuICAgICAgICAgICAgcmluZy5zdHJva2VDb2xvciA9IG5ldyBjYy5Db2xvcigyNTUsIDI1NSwgMjU1KTtcbiAgICAgICAgICAgIHJpbmcuY2lyY2xlKDAsIDAsIDMzKTtcbiAgICAgICAgICAgIHJpbmcuc3Ryb2tlKCk7XG4gICAgICAgIH1cbiAgICAgICAgcGF0aC5zdHJva2UoKTtcblxuICAgICAgICBjb25zdCBiYWNrQnRuID0gdGhpcy5jcmVhdGVSZWN0Tm9kZSh0aGlzLm1hcFJvb3QsIG5ldyBjYy5TaXplKDEyMCwgMzYpLCBuZXcgY2MuQ29sb3IoMjU1LCAyNTUsIDI1NSksICdCYWNrQnRuJyk7XG4gICAgICAgIGJhY2tCdG4uc2V0UG9zaXRpb24oLWVkZ2VYLCB0b3BZIC0gMTEwKTtcbiAgICAgICAgYmFja0J0bi5vcGFjaXR5ID0gMTgwO1xuICAgICAgICBiYWNrQnRuLm9uKGNjLk5vZGUuRXZlbnRUeXBlLlRPVUNIX0VORCwgKCkgPT4gdGhpcy5zaG93SG9tZSgpKTtcbiAgICAgICAgY29uc3QgYmFja0xhYmVsID0gdGhpcy5jcmVhdGVMYWJlbE5vZGUoYmFja0J0biwgJ+i/lOWbnicsIDEyLCBuZXcgY2MuQ29sb3IoMTA3LCAxMTQsIDEyOCkpO1xuICAgICAgICBiYWNrTGFiZWwubm9kZS5zZXRQb3NpdGlvbigwLCAwKTtcblxuICAgICAgICBjb25zdCBmb290ZXIgPSB0aGlzLmNyZWF0ZVJlY3ROb2RlKHRoaXMubWFwUm9vdCwgbmV3IGNjLlNpemUoMjIwLCA1MCksIG5ldyBjYy5Db2xvcigyNTUsIDI1NSwgMjU1KSwgJ01hcEZvb3RlcicpO1xuICAgICAgICBmb290ZXIuc2V0UG9zaXRpb24oMCwgYm90dG9tWSArIDQwKTtcbiAgICAgICAgZm9vdGVyLm9wYWNpdHkgPSAyMjA7XG4gICAgICAgIGNvbnN0IGZvb3RlckxhYmVsID0gdGhpcy5jcmVhdGVMYWJlbE5vZGUoZm9vdGVyLCAn57OW5p6c6LC3JywgMTgsIG5ldyBjYy5Db2xvcigyMzYsIDcyLCAxNTMpKTtcbiAgICAgICAgZm9vdGVyTGFiZWwubm9kZS5zZXRQb3NpdGlvbigwLCAwKTtcbiAgICB9XG5cbiAgICBwcml2YXRlIGNyZWF0ZVByb2ZpbGVVSSgpIHtcbiAgICAgICAgY29uc3Qgc2l6ZSA9IHRoaXMubm9kZS5nZXRDb250ZW50U2l6ZSgpO1xuICAgICAgICBjb25zdCB0b3BZID0gc2l6ZS5oZWlnaHQgLyAyIC0gdGhpcy50b3BJbnNldDtcbiAgICAgICAgY29uc3QgYm90dG9tWSA9IC1zaXplLmhlaWdodCAvIDI7XG4gICAgICAgIGNvbnN0IGVkZ2VYID0gc2l6ZS53aWR0aCAvIDIgLSA5MDtcbiAgICAgICAgdGhpcy5wcm9maWxlUm9vdCA9IG5ldyBjYy5Ob2RlKCdQcm9maWxlUm9vdCcpO1xuICAgICAgICB0aGlzLnByb2ZpbGVSb290LnNldENvbnRlbnRTaXplKHNpemUpO1xuICAgICAgICB0aGlzLnByb2ZpbGVSb290LnBhcmVudCA9IHRoaXMubm9kZTtcblxuICAgICAgICBjb25zdCBiZyA9IHRoaXMuY3JlYXRlUmVjdE5vZGUodGhpcy5wcm9maWxlUm9vdCwgc2l6ZSwgbmV3IGNjLkNvbG9yKDI0NCwgMTE0LCAxODIpLCAnUHJvZmlsZUJnJyk7XG4gICAgICAgIGJnLm9wYWNpdHkgPSAyMzU7XG5cbiAgICAgICAgY29uc3QgY2FyZCA9IG5ldyBjYy5Ob2RlKCdQcm9maWxlQ2FyZCcpO1xuICAgICAgICBjYXJkLnBhcmVudCA9IHRoaXMucHJvZmlsZVJvb3Q7XG4gICAgICAgIGNvbnN0IGNhcmRXaWR0aCA9IE1hdGgubWluKDM2MCwgc2l6ZS53aWR0aCAtIDgwKTtcbiAgICAgICAgY29uc3QgY2FyZEhlaWdodCA9IE1hdGgubWluKDQyMCwgc2l6ZS5oZWlnaHQgLSAxNjApO1xuICAgICAgICBjYXJkLnNldENvbnRlbnRTaXplKGNhcmRXaWR0aCwgY2FyZEhlaWdodCk7XG4gICAgICAgIGNhcmQuc2V0UG9zaXRpb24oMCwgMCk7XG4gICAgICAgIGNvbnN0IGNhcmRCZyA9IGNhcmQuYWRkQ29tcG9uZW50KGNjLkdyYXBoaWNzKTtcbiAgICAgICAgY2FyZEJnLmZpbGxDb2xvciA9IG5ldyBjYy5Db2xvcigyNTUsIDI1NSwgMjU1KTtcbiAgICAgICAgY2FyZEJnLnJvdW5kUmVjdCgtY2FyZFdpZHRoIC8gMiwgLWNhcmRIZWlnaHQgLyAyLCBjYXJkV2lkdGgsIGNhcmRIZWlnaHQsIDI0KTtcbiAgICAgICAgY2FyZEJnLmZpbGwoKTtcblxuICAgICAgICBjb25zdCBhdmF0YXJXcmFwID0gbmV3IGNjLk5vZGUoJ1Byb2ZpbGVBdmF0YXInKTtcbiAgICAgICAgYXZhdGFyV3JhcC5wYXJlbnQgPSBjYXJkO1xuICAgICAgICBhdmF0YXJXcmFwLnNldENvbnRlbnRTaXplKDk2LCA5Nik7XG4gICAgICAgIGF2YXRhcldyYXAuc2V0UG9zaXRpb24oMCwgY2FyZEhlaWdodCAvIDIgLSA4MCk7XG4gICAgICAgIGNvbnN0IGF2YXRhckJnID0gYXZhdGFyV3JhcC5hZGRDb21wb25lbnQoY2MuR3JhcGhpY3MpO1xuICAgICAgICBhdmF0YXJCZy5maWxsQ29sb3IgPSBuZXcgY2MuQ29sb3IoMjU1LCAyNTUsIDI1NSk7XG4gICAgICAgIGF2YXRhckJnLmNpcmNsZSgwLCAwLCA0OCk7XG4gICAgICAgIGF2YXRhckJnLmZpbGwoKTtcbiAgICAgICAgdGhpcy5wcm9maWxlQXZhdGFyRmFsbGJhY2sgPSBhdmF0YXJXcmFwO1xuICAgICAgICB0aGlzLnByb2ZpbGVBdmF0YXJTcHJpdGUgPSBhdmF0YXJXcmFwLmFkZENvbXBvbmVudChjYy5TcHJpdGUpO1xuXG4gICAgICAgIHRoaXMucHJvZmlsZU5hbWUgPSB0aGlzLmNyZWF0ZUxhYmVsTm9kZShjYXJkLCAn57OW5p6c546p5a62JywgMjIsIG5ldyBjYy5Db2xvcigzMSwgNDEsIDU1KSk7XG4gICAgICAgIHRoaXMucHJvZmlsZU5hbWUubm9kZS5zZXRQb3NpdGlvbigwLCBjYXJkSGVpZ2h0IC8gMiAtIDE0MCk7XG4gICAgICAgIHRoaXMucHJvZmlsZUxldmVsID0gdGhpcy5jcmVhdGVMYWJlbE5vZGUoY2FyZCwgJ+ezluaenOWkp+W4iCBMdi4xJywgMTQsIG5ldyBjYy5Db2xvcigyMzYsIDcyLCAxNTMpKTtcbiAgICAgICAgdGhpcy5wcm9maWxlTGV2ZWwubm9kZS5zZXRQb3NpdGlvbigwLCBjYXJkSGVpZ2h0IC8gMiAtIDE3MCk7XG5cbiAgICAgICAgdGhpcy5wcm9maWxlU2NvcmUgPSB0aGlzLmNyZWF0ZUxhYmVsTm9kZShjYXJkLCAnMCcsIDIwLCBuZXcgY2MuQ29sb3IoMjM2LCA3MiwgMTUzKSk7XG4gICAgICAgIHRoaXMucHJvZmlsZVNjb3JlLm5vZGUuc2V0UG9zaXRpb24oLTkwLCAxMCk7XG4gICAgICAgIHRoaXMucHJvZmlsZVN0YXJzID0gdGhpcy5jcmVhdGVMYWJlbE5vZGUoY2FyZCwgJ+KtkCAwJywgMjAsIG5ldyBjYy5Db2xvcig1OSwgMTMwLCAyNDYpKTtcbiAgICAgICAgdGhpcy5wcm9maWxlU3RhcnMubm9kZS5zZXRQb3NpdGlvbig5MCwgMTApO1xuICAgICAgICBjb25zdCBzY29yZUNhcHRpb24gPSB0aGlzLmNyZWF0ZUxhYmVsTm9kZShjYXJkLCAn5oC756ev5YiGJywgMTIsIG5ldyBjYy5Db2xvcigxMDcsIDExNCwgMTI4KSk7XG4gICAgICAgIHNjb3JlQ2FwdGlvbi5ub2RlLnNldFBvc2l0aW9uKC05MCwgLTE0KTtcbiAgICAgICAgY29uc3Qgc3RhcnNDYXB0aW9uID0gdGhpcy5jcmVhdGVMYWJlbE5vZGUoY2FyZCwgJ+aYn+aYnycsIDEyLCBuZXcgY2MuQ29sb3IoMTA3LCAxMTQsIDEyOCkpO1xuICAgICAgICBzdGFyc0NhcHRpb24ubm9kZS5zZXRQb3NpdGlvbig5MCwgLTE0KTtcblxuICAgICAgICB0aGlzLnByb2ZpbGVMZXZlbHMgPSB0aGlzLmNyZWF0ZUxhYmVsTm9kZShjYXJkLCAnMCcsIDIwLCBuZXcgY2MuQ29sb3IoMTM5LCA5MiwgMjQ2KSk7XG4gICAgICAgIHRoaXMucHJvZmlsZUxldmVscy5ub2RlLnNldFBvc2l0aW9uKDAsIC01MCk7XG4gICAgICAgIGNvbnN0IGxldmVsc0NhcHRpb24gPSB0aGlzLmNyZWF0ZUxhYmVsTm9kZShjYXJkLCAn5bey6YCa5YWzJywgMTIsIG5ldyBjYy5Db2xvcigxMDcsIDExNCwgMTI4KSk7XG4gICAgICAgIGxldmVsc0NhcHRpb24ubm9kZS5zZXRQb3NpdGlvbigwLCAtNzUpO1xuXG4gICAgICAgIGNvbnN0IHJlc2V0QnRuID0gdGhpcy5jcmVhdGVSZWN0Tm9kZShjYXJkLCBuZXcgY2MuU2l6ZSgxODAsIDQ0KSwgbmV3IGNjLkNvbG9yKDI0OCwgMTEzLCAxMTMpLCAnUmVzZXRCdG4nKTtcbiAgICAgICAgcmVzZXRCdG4uc2V0UG9zaXRpb24oMCwgLWNhcmRIZWlnaHQgLyAyICsgNjApO1xuICAgICAgICByZXNldEJ0bi5vbihjYy5Ob2RlLkV2ZW50VHlwZS5UT1VDSF9FTkQsICgpID0+IHRoaXMucmVzZXRVc2VyKCkpO1xuICAgICAgICBjb25zdCByZXNldExhYmVsID0gdGhpcy5jcmVhdGVMYWJlbE5vZGUocmVzZXRCdG4sICfph43nva7ov5vluqYnLCAxNCwgbmV3IGNjLkNvbG9yKDI1NSwgMjU1LCAyNTUpKTtcbiAgICAgICAgcmVzZXRMYWJlbC5ub2RlLnNldFBvc2l0aW9uKDAsIDApO1xuXG4gICAgICAgIGNvbnN0IGJhY2tCdG4gPSB0aGlzLmNyZWF0ZVJlY3ROb2RlKHRoaXMucHJvZmlsZVJvb3QsIG5ldyBjYy5TaXplKDEyMCwgMzYpLCBuZXcgY2MuQ29sb3IoMjU1LCAyNTUsIDI1NSksICdCYWNrQnRuJyk7XG4gICAgICAgIGJhY2tCdG4uc2V0UG9zaXRpb24oLWVkZ2VYLCB0b3BZIC0gNjApO1xuICAgICAgICBiYWNrQnRuLm9wYWNpdHkgPSAxODA7XG4gICAgICAgIGJhY2tCdG4ub24oY2MuTm9kZS5FdmVudFR5cGUuVE9VQ0hfRU5ELCAoKSA9PiB0aGlzLnNob3dNYXAoKSk7XG4gICAgICAgIGNvbnN0IGJhY2tMYWJlbCA9IHRoaXMuY3JlYXRlTGFiZWxOb2RlKGJhY2tCdG4sICfov5Tlm54nLCAxMiwgbmV3IGNjLkNvbG9yKDEwNywgMTE0LCAxMjgpKTtcbiAgICAgICAgYmFja0xhYmVsLm5vZGUuc2V0UG9zaXRpb24oMCwgMCk7XG4gICAgfVxufVxuIl19
//------QC-SOURCE-SPLIT------
