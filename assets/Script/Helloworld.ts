const { ccclass, property } = cc._decorator;
declare const wx: any;

type CellPos = { r: number; c: number };
type UserData = {
    name: string;
    avatarIndex: number;
    avatarUrl?: string;
    level: number;
    stars: number;
    totalScore: number;
    unlockedLevels: number;
    levelStars: number[];
};

@ccclass
export default class Helloworld extends cc.Component {
    @property(cc.Label)
    label: cc.Label = null;

    @property
    levelId: number = 1;

    private readonly gridSize = 8;
    private readonly totalLevels = 15;
    private readonly storageKey = 'candy_master_user';
    private readonly avatarEmojis = ['🧁', '🍬', '🍭', '🍩', '🍓', '🍏'];
    private readonly candyEmojis = ['🍓', '🍋', '🍬', '🍇', '🍏', '🍊'];
    private readonly candyColors = [
        new cc.Color(248, 113, 113),
        new cc.Color(251, 191, 36),
        new cc.Color(244, 114, 182),
        new cc.Color(167, 139, 250),
        new cc.Color(74, 222, 128),
        new cc.Color(96, 165, 250),
    ];

    private grid: number[][] = [];
    private cellNodes: cc.Node[][] = [];
    private cellLabels: cc.Label[][] = [];
    private cellGraphics: cc.Graphics[][] = [];
    private selected: CellPos | null = null;
    private isProcessing = false;
    private gameState: 'home' | 'playing' | 'won' | 'lost' = 'home';
    private score = 0;
    private moves = 25;
    private target = 0;
    private rewardApplied = false;
    private dragStartPos: cc.Vec2 = null;
    private dragStartCell: CellPos | null = null;
    private dragSwapped = false;
    private boardPixelSize = 0;
    private topInset = 0;

    private homeRoot: cc.Node = null;
    private mapRoot: cc.Node = null;
    private profileRoot: cc.Node = null;
    private gameRoot: cc.Node = null;
    private boardRoot: cc.Node = null;
    private scoreLabel: cc.Label = null;
    private movesLabel: cc.Label = null;
    private levelLabel: cc.Label = null;
    private targetLabel: cc.Label = null;
    private targetFill: cc.Node = null;
    private targetFillGraphics: cc.Graphics = null;
    private modalRoot: cc.Node = null;
    private modalTitle: cc.Label = null;
    private modalScore: cc.Label = null;
    private modalPrimaryLabel: cc.Label = null;
    private mapUserName: cc.Label = null;
    private mapUserLevel: cc.Label = null;
    private mapUserStars: cc.Label = null;
    private mapUserScore: cc.Label = null;
    private mapAvatarLabel: cc.Label = null;
    private mapAvatarSprite: cc.Sprite = null;
    private mapAvatarFallback: cc.Node = null;
    private levelButtons: cc.Node[] = [];
    private levelButtonLabels: cc.Label[] = [];
    private levelStarsLabels: cc.Label[] = [];
    private mapScrollView: cc.ScrollView = null;
    private mapScrollContent: cc.Node = null;
    private profileName: cc.Label = null;
    private profileLevel: cc.Label = null;
    private profileStars: cc.Label = null;
    private profileScore: cc.Label = null;
    private profileLevels: cc.Label = null;
    private profileAvatarSprite: cc.Sprite = null;
    private profileAvatarFallback: cc.Node = null;

    private user: UserData = null;

    onLoad() {
        this.node.removeAllChildren();
        this.topInset = this.getTopInset();
        this.loadUser();
        this.target = 1000 + this.levelId * 500;
        this.createHomeUI();
        this.createMapUI();
        this.createProfileUI();
        this.createGameUI();
        this.showHome();
    }

    private createHomeUI() {
        const size = this.node.getContentSize();
        const topY = size.height / 2 - this.topInset;
        const bottomY = -size.height / 2;
        this.homeRoot = new cc.Node('HomeRoot');
        this.homeRoot.setContentSize(size);
        this.homeRoot.parent = this.node;

        const bg = this.createRectNode(this.homeRoot, size, new cc.Color(236, 72, 153), 'HomeBg');
        bg.opacity = 220;

        const title = this.createLabelNode(this.homeRoot, '糖果\n大师', 64, new cc.Color(255, 255, 255));
        title.node.setPosition(0, topY - 180);
        title.lineHeight = 70;
        title.horizontalAlign = cc.Label.HorizontalAlign.CENTER;

        const sub = this.createLabelNode(this.homeRoot, '欢迎来到糖果谷', 18, new cc.Color(255, 255, 255));
        sub.node.setPosition(0, topY - 250);
        sub.node.opacity = 180;

        const playBtn = this.createCircleButton(this.homeRoot, 120, new cc.Color(248, 113, 113), '开始');
        playBtn.node.setPosition(0, 10);
        playBtn.node.on(cc.Node.EventType.TOUCH_END, () => this.handlePlay());

        const profileBtn = this.createRectNode(this.homeRoot, new cc.Size(160, 44), new cc.Color(255, 255, 255), 'ProfileBtn');
        profileBtn.setPosition(0, bottomY + 140);
        profileBtn.opacity = 200;
        profileBtn.on(cc.Node.EventType.TOUCH_END, () => this.showProfile());
        const profileLabel = this.createLabelNode(profileBtn, '个人中心', 16, new cc.Color(236, 72, 153));
        profileLabel.node.setPosition(0, 0);

        const footer = this.createLabelNode(this.homeRoot, '2024 糖果谷工作室', 14, new cc.Color(255, 255, 255));
        footer.node.setPosition(0, bottomY + 40);
        footer.node.opacity = 140;
    }

    private createGameUI() {
        const size = this.node.getContentSize();
        this.gameRoot = new cc.Node('GameRoot');
        this.gameRoot.setContentSize(size);
        this.gameRoot.parent = this.node;

        const bg = this.createRectNode(this.gameRoot, size, new cc.Color(244, 114, 182), 'GameBg');
        bg.opacity = 235;

        this.createHeader();
        this.createTargetBar();
        this.createBoard();
        this.createFooter();
        this.createModal();
    }

    private createHeader() {
        const size = this.node.getContentSize();
        const topY = size.height / 2 - this.topInset;
        const edgeX = size.width / 2 - 100;
        const backX = -size.width / 2 + 70;
        const scoreX = backX + 120;
        const movesX = size.width / 2 - 90;
        const header = new cc.Node('Header');
        header.parent = this.gameRoot;
        header.setPosition(0, topY - 70);

        const backBtn = this.createRectNode(header, new cc.Size(80, 32), new cc.Color(255, 255, 255), 'BackBtn');
        backBtn.setPosition(backX, 0);
        backBtn.opacity = 200;
        backBtn.on(cc.Node.EventType.TOUCH_END, () => this.showHome());
        const backLabel = this.createLabelNode(backBtn, '返回', 12, new cc.Color(107, 114, 128));
        backLabel.node.setPosition(0, 0);

        const scoreTitle = this.createLabelNode(header, '得分', 14, new cc.Color(255, 255, 255));
        scoreTitle.node.setPosition(scoreX, 10);
        scoreTitle.node.opacity = 180;
        this.scoreLabel = this.createLabelNode(header, '0', 28, new cc.Color(255, 255, 255));
        this.scoreLabel.node.setPosition(scoreX, -18);

        const movesTitle = this.createLabelNode(header, '步数', 14, new cc.Color(255, 255, 255));
        movesTitle.node.setPosition(movesX, 10);
        movesTitle.node.opacity = 180;
        this.movesLabel = this.createLabelNode(header, '25', 28, new cc.Color(255, 255, 255));
        this.movesLabel.node.setPosition(movesX, -18);

        this.levelLabel = this.createLabelNode(header, '第 1 关', 16, new cc.Color(255, 255, 255));
        this.levelLabel.node.setPosition(0, 0);
        this.levelLabel.node.opacity = 200;
    }

    private createTargetBar() {
        const size = this.node.getContentSize();
        const topY = size.height / 2 - this.topInset;
        const barRoot = new cc.Node('TargetBar');
        barRoot.parent = this.gameRoot;
        barRoot.setPosition(0, topY - 130);

        const barSize = new cc.Size(360, 16);
        const barBg = this.createRectNode(barRoot, barSize, new cc.Color(255, 255, 255), 'TargetBg');
        barBg.opacity = 80;

        this.targetFill = new cc.Node('TargetFill');
        this.targetFill.parent = barRoot;
        this.targetFill.setContentSize(barSize);
        this.targetFill.setAnchorPoint(0, 0.5);
        this.targetFill.setPosition(-barSize.width / 2, 0);
        this.targetFillGraphics = this.targetFill.addComponent(cc.Graphics);
        this.targetFillGraphics.fillColor = new cc.Color(251, 191, 36);

        this.targetLabel = this.createLabelNode(barRoot, `目标：${this.target}`, 14, new cc.Color(255, 255, 255));
        this.targetLabel.node.setPosition(0, -24);
    }

    private createBoard() {
        const size = this.node.getContentSize();
        const topY = size.height / 2;
        const bottomY = -size.height / 2;
        this.boardRoot = new cc.Node('Board');
        this.boardRoot.parent = this.gameRoot;
        const headerY = topY - 70;
        const targetY = topY - 130;
        const footerY = bottomY + 80;
        const boardCenterY = (targetY + footerY) / 2 - 10;
        this.boardRoot.setPosition(0, boardCenterY);

        const cellSize = 52;
        const gap = 6;
        const boardSize = this.gridSize * cellSize + (this.gridSize - 1) * gap;
        this.boardPixelSize = boardSize;
        const startX = -boardSize / 2 + cellSize / 2;
        const startY = boardSize / 2 - cellSize / 2;

        for (let r = 0; r < this.gridSize; r++) {
            this.cellNodes[r] = [];
            this.cellLabels[r] = [];
            this.cellGraphics[r] = [];
            for (let c = 0; c < this.gridSize; c++) {
                const cell = new cc.Node(`Cell-${r}-${c}`);
                cell.parent = this.boardRoot;
                cell.setContentSize(cellSize, cellSize);
                cell.setPosition(startX + c * (cellSize + gap), startY - r * (cellSize + gap));
                cell.on(cc.Node.EventType.TOUCH_START, (event: cc.Event.EventTouch) =>
                    this.onCellTouchStart(r, c, event),
                );
                cell.on(cc.Node.EventType.TOUCH_MOVE, (event: cc.Event.EventTouch) =>
                    this.onCellTouchMove(r, c, event),
                );
                cell.on(cc.Node.EventType.TOUCH_END, (event: cc.Event.EventTouch) =>
                    this.onCellTouchEnd(r, c, event),
                );
                cell.on(cc.Node.EventType.TOUCH_CANCEL, (event: cc.Event.EventTouch) =>
                    this.onCellTouchEnd(r, c, event),
                );

                const graphics = cell.addComponent(cc.Graphics);
                graphics.lineWidth = 0;

                const label = cell.addComponent(cc.Label);
                label.string = '';
                label.fontSize = 24;
                label.lineHeight = 26;
                label.horizontalAlign = cc.Label.HorizontalAlign.CENTER;
                label.verticalAlign = cc.Label.VerticalAlign.CENTER;

                this.cellNodes[r][c] = cell;
                this.cellLabels[r][c] = label;
                this.cellGraphics[r][c] = graphics;
            }
        }
    }

    private createFooter() {
        const size = this.node.getContentSize();
        const bottomY = -size.height / 2;
        const footer = new cc.Node('Footer');
        footer.parent = this.gameRoot;
        footer.setPosition(0, bottomY + 80);

        const powers = ['🚀', '💣', '🌈'];
        powers.forEach((emoji, index) => {
            const btn = this.createCircleButton(footer, 44, new cc.Color(255, 255, 255), emoji);
            btn.node.setPosition(-90 + index * 90, 0);
            btn.node.opacity = 200;
        });
    }

    private createModal() {
        this.modalRoot = new cc.Node('Modal');
        this.modalRoot.parent = this.gameRoot;
        this.modalRoot.setContentSize(this.gameRoot.getContentSize());
        this.modalRoot.active = false;

        const overlay = this.createRectNode(this.modalRoot, this.gameRoot.getContentSize(), new cc.Color(0, 0, 0), 'Overlay');
        overlay.opacity = 160;
        this.modalRoot.addComponent(cc.BlockInputEvents);

        const panel = new cc.Node('Panel');
        panel.parent = this.modalRoot;
        panel.setContentSize(320, 300);
        panel.setPosition(0, 0);
        const panelBg = panel.addComponent(cc.Graphics);
        panelBg.fillColor = new cc.Color(255, 255, 255);
        panelBg.roundRect(-160, -150, 320, 300, 20);
        panelBg.fill();

        this.modalTitle = this.createLabelNode(panel, '通关成功！', 28, new cc.Color(236, 72, 153));
        this.modalTitle.node.setPosition(0, 80);

        this.modalScore = this.createLabelNode(panel, '最终得分：0', 18, new cc.Color(107, 114, 128));
        this.modalScore.node.setPosition(0, 40);

        const primary = this.createRectNode(panel, new cc.Size(220, 50), new cc.Color(244, 114, 182), 'PrimaryBtn');
        primary.setPosition(0, -20);
        primary.on(cc.Node.EventType.TOUCH_END, () => this.onPrimaryAction());
        this.modalPrimaryLabel = this.createLabelNode(primary, '继续', 18, new cc.Color(255, 255, 255));
        this.modalPrimaryLabel.node.setPosition(0, 0);

        const secondary = this.createLabelNode(panel, '返回地图', 14, new cc.Color(156, 163, 175));
        secondary.node.setPosition(0, -80);
        secondary.node.on(cc.Node.EventType.TOUCH_END, () => this.showMap());
    }

    private startGame(level?: number) {
        if (level) this.levelId = level;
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
    }

    private showHome() {
        this.homeRoot.active = true;
        this.mapRoot.active = false;
        this.profileRoot.active = false;
        this.gameRoot.active = false;
        this.gameState = 'home';
    }

    private showMap() {
        this.homeRoot.active = false;
        this.mapRoot.active = true;
        this.profileRoot.active = false;
        this.gameRoot.active = false;
        this.updateUserUI();
        if (this.mapScrollView) {
            this.mapScrollView.stopAutoScroll();
            this.mapScrollView.scrollToTop(0.01);
        }
    }

    private showProfile() {
        this.homeRoot.active = false;
        this.mapRoot.active = false;
        this.profileRoot.active = true;
        this.gameRoot.active = false;
        this.updateUserUI();
    }

    private createBoardData() {
        this.grid = [];
        for (let r = 0; r < this.gridSize; r++) {
            const row: number[] = [];
            for (let c = 0; c < this.gridSize; c++) {
                let options: number[] = [];
                for (let i = 0; i < this.candyEmojis.length; i++) {
                    options.push(i);
                }
                if (c >= 2 && row[c - 1] === row[c - 2]) {
                    options = options.filter((t) => t !== row[c - 1]);
                }
                if (r >= 2 && this.grid[r - 1][c] === this.grid[r - 2][c]) {
                    options = options.filter((t) => t !== this.grid[r - 1][c]);
                }
                row[c] = options[Math.floor(Math.random() * options.length)];
            }
            this.grid.push(row);
        }
    }

    private renderBoard() {
        for (let r = 0; r < this.gridSize; r++) {
            for (let c = 0; c < this.gridSize; c++) {
                this.updateCell(r, c);
            }
        }
    }

    private updateCell(r: number, c: number) {
        const type = this.grid[r][c];
        const node = this.cellNodes[r][c];
        const label = this.cellLabels[r][c];
        const graphics = this.cellGraphics[r][c];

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
    }

    private updateHeader() {
        if (this.scoreLabel) this.scoreLabel.string = `${this.score}`;
        if (this.movesLabel) this.movesLabel.string = `${this.moves}`;
        if (this.targetLabel) this.targetLabel.string = `目标：${this.target}`;
        if (this.levelLabel) this.levelLabel.string = `第 ${this.levelId} 关`;
    }

    private updateTargetBar() {
        if (!this.targetFill) return;
        const barWidth = 360;
        const barHeight = 16;
        const pct = Math.min(1, this.score / this.target);
        const fillWidth = barWidth * pct;
        this.targetFillGraphics.clear();
        this.targetFillGraphics.fillColor = new cc.Color(251, 191, 36);
        this.targetFillGraphics.fillRect(0, -barHeight / 2, fillWidth, barHeight);
    }

    private async onCellClick(r: number, c: number) {
        if (this.isProcessing || this.gameState !== 'playing') return;
        if (!this.selected) {
            this.selected = { r, c };
            this.highlightCell(r, c, true);
            return;
        }

        const prev = this.selected;
        this.highlightCell(prev.r, prev.c, false);
        this.selected = null;

        const rowDiff = Math.abs(prev.r - r);
        const colDiff = Math.abs(prev.c - c);
        if (!((rowDiff === 1 && colDiff === 0) || (rowDiff === 0 && colDiff === 1))) {
            return;
        }

        await this.swapAndResolve(prev, { r, c });
    }

    private onCellTouchStart(r: number, c: number, event: cc.Event.EventTouch) {
        if (this.isProcessing || this.gameState !== 'playing') return;
        this.dragStartPos = event.getLocation();
        this.dragStartCell = { r, c };
        this.dragSwapped = false;
    }

    private onCellTouchMove(r: number, c: number, event: cc.Event.EventTouch) {
        if (this.isProcessing || this.gameState !== 'playing') return;
        if (!this.dragStartPos || !this.dragStartCell || this.dragSwapped) return;
        const current = event.getLocation();
        const dx = current.x - this.dragStartPos.x;
        const dy = current.y - this.dragStartPos.y;
        const threshold = 18;
        if (Math.abs(dx) < threshold && Math.abs(dy) < threshold) return;

        let target: CellPos = null;
        if (Math.abs(dx) > Math.abs(dy)) {
            const dir = dx > 0 ? 1 : -1;
            target = { r: this.dragStartCell.r, c: this.dragStartCell.c + dir };
        } else {
            const dir = dy > 0 ? -1 : 1;
            target = { r: this.dragStartCell.r + dir, c: this.dragStartCell.c };
        }

        if (
            target.r >= 0 &&
            target.r < this.gridSize &&
            target.c >= 0 &&
            target.c < this.gridSize
        ) {
            this.dragSwapped = true;
            this.highlightCell(this.dragStartCell.r, this.dragStartCell.c, false);
            this.selected = null;
            this.swapAndResolve(this.dragStartCell, target);
        }
    }

    private onCellTouchEnd(r: number, c: number, event: cc.Event.EventTouch) {
        if (this.isProcessing || this.gameState !== 'playing') return;
        if (this.dragSwapped) {
            this.dragStartPos = null;
            this.dragStartCell = null;
            return;
        }
        this.dragStartPos = null;
        this.dragStartCell = null;
        this.onCellClick(r, c);
    }

    private highlightCell(r: number, c: number, active: boolean) {
        const node = this.cellNodes[r][c];
        node.scale = active ? 0.9 : 1;
    }

    private async swapAndResolve(a: CellPos, b: CellPos) {
        this.isProcessing = true;
        this.swapTypes(a, b);
        this.updateCell(a.r, a.c);
        this.updateCell(b.r, b.c);

        const matches = this.findMatches();
        this.moves -= 1;
        this.updateHeader();
        if (matches.length > 0) {
            await this.processMatches();
        } else {
            this.isProcessing = false;
        }
        this.checkGameOver();
    }

    private swapTypes(a: CellPos, b: CellPos) {
        const temp = this.grid[a.r][a.c];
        this.grid[a.r][a.c] = this.grid[b.r][b.c];
        this.grid[b.r][b.c] = temp;
    }

    private findMatches(): CellPos[] {
        const matches: CellPos[] = [];
        const marked: boolean[][] = Array.from({ length: this.gridSize }, () =>
            Array.from({ length: this.gridSize }, () => false),
        );

        for (let r = 0; r < this.gridSize; r++) {
            for (let c = 0; c < this.gridSize - 2; c++) {
                const t = this.grid[r][c];
                if (t >= 0 && t === this.grid[r][c + 1] && t === this.grid[r][c + 2]) {
                    for (let i = 0; i < 3; i++) marked[r][c + i] = true;
                }
            }
        }

        for (let c = 0; c < this.gridSize; c++) {
            for (let r = 0; r < this.gridSize - 2; r++) {
                const t = this.grid[r][c];
                if (t >= 0 && t === this.grid[r + 1][c] && t === this.grid[r + 2][c]) {
                    for (let i = 0; i < 3; i++) marked[r + i][c] = true;
                }
            }
        }

        for (let r = 0; r < this.gridSize; r++) {
            for (let c = 0; c < this.gridSize; c++) {
                if (marked[r][c]) matches.push({ r, c });
            }
        }

        return matches;
    }

    private async processMatches() {
        let combo = 1;
        while (true) {
            const matches = this.findMatches();
            if (matches.length === 0) break;

            this.score += matches.length * 10 * combo;
            this.user.totalScore += matches.length * 10 * combo;
            this.saveUser();
            this.updateHeader();
            this.updateTargetBar();

            matches.forEach((pos) => {
                this.grid[pos.r][pos.c] = -1;
            });
            this.renderBoard();
            await this.wait(200);

            this.applyGravity();
            this.fillEmpty();
            this.renderBoard();
            await this.wait(150);

            combo += 1;
        }
        this.isProcessing = false;
    }

    private applyGravity() {
        for (let c = 0; c < this.gridSize; c++) {
            let writeRow = this.gridSize - 1;
            for (let r = this.gridSize - 1; r >= 0; r--) {
                if (this.grid[r][c] >= 0) {
                    this.grid[writeRow][c] = this.grid[r][c];
                    if (writeRow !== r) this.grid[r][c] = -1;
                    writeRow -= 1;
                }
            }
        }
    }

    private fillEmpty() {
        for (let r = 0; r < this.gridSize; r++) {
            for (let c = 0; c < this.gridSize; c++) {
                if (this.grid[r][c] < 0) {
                    this.grid[r][c] = Math.floor(Math.random() * this.candyEmojis.length);
                }
            }
        }
    }

    private checkGameOver() {
        if (this.moves > 0) return;
        if (this.score >= this.target) {
            this.gameState = 'won';
        } else {
            this.gameState = 'lost';
        }
        this.showModal();
    }

    private showModal() {
        this.modalRoot.active = true;
        if (this.gameState === 'won') {
            this.modalTitle.string = '通关成功！';
            this.modalTitle.node.color = new cc.Color(236, 72, 153);
            this.modalPrimaryLabel.string = '继续';
            this.applyWinRewards();
        } else {
            this.modalTitle.string = '步数用尽';
            this.modalTitle.node.color = new cc.Color(107, 114, 128);
            this.modalPrimaryLabel.string = '重试';
        }
        this.modalScore.string = `最终得分：${this.score}`;
    }

    private onPrimaryAction() {
        if (this.gameState === 'won') {
            const nextLevel = Math.min(this.levelId + 1, this.totalLevels);
            this.startGame(nextLevel);
            return;
        }
        this.startGame();
    }

    private applyWinRewards() {
        if (this.rewardApplied) return;
        this.rewardApplied = true;
        const starsEarned =
            this.score >= this.target * 1.5 ? 3 : this.score >= this.target * 1.2 ? 2 : 1;
        this.user.stars += starsEarned;
        this.user.totalScore += this.score;
        this.user.unlockedLevels = Math.max(this.user.unlockedLevels, this.levelId + 1);
        this.user.levelStars[this.levelId - 1] = Math.max(
            this.user.levelStars[this.levelId - 1],
            starsEarned,
        );
        this.user.level = 1 + Math.floor(this.user.stars / 5);
        this.saveUser();
    }

    private loadUser() {
        const raw = cc.sys.localStorage.getItem(this.storageKey);
        if (raw) {
            try {
                this.user = JSON.parse(raw);
                if (!this.user.levelStars || this.user.levelStars.length !== this.totalLevels) {
                    this.user.levelStars = Array.from({ length: this.totalLevels }, () => 0);
                }
                return;
            } catch (err) {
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
            levelStars: Array.from({ length: this.totalLevels }, () => 0),
        };
        this.saveUser();
    }

    private saveUser() {
        cc.sys.localStorage.setItem(this.storageKey, JSON.stringify(this.user));
    }

    private resetUser() {
        cc.sys.localStorage.removeItem(this.storageKey);
        this.loadUser();
        this.levelId = 1;
        this.showHome();
    }

    private updateUserUI() {
        if (this.mapUserName) this.mapUserName.string = this.user.name;
        if (this.mapUserLevel) this.mapUserLevel.string = `等级 ${this.user.level}`;
        if (this.mapUserStars) this.mapUserStars.string = `⭐ ${this.user.stars}`;
        if (this.mapUserScore) this.mapUserScore.string = `🍭 ${this.user.totalScore}`;
        this.updateAvatarDisplay();
        this.updateLevelButtons();

        if (this.profileName) this.profileName.string = this.user.name;
        if (this.profileLevel) this.profileLevel.string = `糖果大师 Lv.${this.user.level}`;
        if (this.profileStars) this.profileStars.string = `⭐ ${this.user.stars}`;
        if (this.profileScore) this.profileScore.string = `${this.user.totalScore}`;
        if (this.profileLevels) this.profileLevels.string = `${Math.max(0, this.user.unlockedLevels - 1)}`;
    }

    private handleAvatarTap() {
        this.requestWeChatProfile();
        this.showProfile();
    }

    private handlePlay() {
        if (typeof wx !== 'undefined' && typeof wx.login === 'function') {
            wx.login({
                success: () => this.showMap(),
                fail: () => this.showMap(),
            });
            return;
        }
        this.showMap();
    }

    private updateAvatarDisplay() {
        const fallbackEmoji = this.avatarEmojis[this.user.avatarIndex];
        if (this.mapAvatarLabel) this.mapAvatarLabel.string = fallbackEmoji;

        if (this.user.avatarUrl) {
            this.loadRemoteAvatar(this.user.avatarUrl, (spriteFrame) => {
                if (this.mapAvatarSprite) {
                    this.mapAvatarSprite.spriteFrame = spriteFrame;
                    this.mapAvatarLabel.node.opacity = 0;
                }
                if (this.profileAvatarSprite) {
                    this.profileAvatarSprite.spriteFrame = spriteFrame;
                }
            });
        } else {
            if (this.mapAvatarLabel) this.mapAvatarLabel.node.opacity = 255;
        }
    }

    private requestWeChatProfile() {
        if (typeof wx === 'undefined') return;

        if (typeof wx.login !== 'function') return;

        wx.login({
            success: () => {
                if (typeof wx.getUserProfile === 'function') {
                    wx.getUserProfile({
                        desc: '获取你的头像和昵称用于展示',
                        success: (res: any) => {
                            const info = res.userInfo || {};
                            if (info.nickName) this.user.name = info.nickName;
                            if (info.avatarUrl) this.user.avatarUrl = info.avatarUrl;
                            this.saveUser();
                            this.updateUserUI();
                        },
                        fail: () => {
                            // User declined or not supported.
                        },
                    });
                    return;
                }

                if (typeof wx.getUserInfo === 'function') {
                    wx.getUserInfo({
                        withCredentials: false,
                        success: (res: any) => {
                            const info = res.userInfo || {};
                            if (info.nickName) this.user.name = info.nickName;
                            if (info.avatarUrl) this.user.avatarUrl = info.avatarUrl;
                            this.saveUser();
                            this.updateUserUI();
                        },
                        fail: () => {
                            // User declined or not supported.
                        },
                    });
                }
            },
            fail: () => {
                // login failed
            },
        });
    }

    private loadRemoteAvatar(url: string, onComplete: (frame: cc.SpriteFrame) => void) {
        cc.loader.load(
            { url, type: 'png' },
            (err: Error, texture: cc.Texture2D) => {
                if (err || !texture) return;
                const frame = new cc.SpriteFrame(texture);
                onComplete(frame);
            },
        );
    }

    private getTopInset(): number {
        if (typeof wx === 'undefined') return 0;
        try {
            if (typeof wx.getMenuButtonBoundingClientRect !== 'function') return 0;
            if (typeof wx.getSystemInfoSync !== 'function') return 0;
            const rect = wx.getMenuButtonBoundingClientRect();
            const frame = cc.view.getFrameSize();
            const scale =
                frame.height > 0 ? this.node.getContentSize().height / frame.height : 1;
            const insetPx = Math.max(0, rect.bottom + 8);
            return insetPx * scale;
        } catch (err) {
            return 0;
        }
    }

    private updateLevelButtons() {
        for (let i = 0; i < this.totalLevels; i++) {
            const node = this.levelButtons[i];
            const label = this.levelButtonLabels[i];
            const starsLabel = this.levelStarsLabels[i];
            if (!node || !label) continue;
            const level = i + 1;
            const unlocked = level <= this.user.unlockedLevels;
            node.opacity = unlocked ? 255 : 120;
            label.node.color = unlocked ? new cc.Color(255, 255, 255) : new cc.Color(107, 114, 128);
            if (starsLabel) {
                const starCount = this.user.levelStars[i] || 0;
                starsLabel.string = starCount > 0 ? '⭐'.repeat(starCount) : '';
            }
        }
    }

    private wait(ms: number) {
        return new Promise<void>((resolve) => {
            this.scheduleOnce(() => resolve(), ms / 1000);
        });
    }

    private createRectNode(parent: cc.Node, size: cc.Size, color: cc.Color, name: string) {
        const node = new cc.Node(name);
        node.parent = parent;
        node.setContentSize(size);
        const graphics = node.addComponent(cc.Graphics);
        graphics.fillColor = color;
        graphics.fillRect(-size.width / 2, -size.height / 2, size.width, size.height);
        return node;
    }

    private createLabelNode(parent: cc.Node, text: string, fontSize: number, color: cc.Color) {
        const node = new cc.Node('Label');
        node.parent = parent;
        const label = node.addComponent(cc.Label);
        label.string = text;
        label.fontSize = fontSize;
        label.lineHeight = Math.round(fontSize * 1.2);
        label.horizontalAlign = cc.Label.HorizontalAlign.CENTER;
        label.verticalAlign = cc.Label.VerticalAlign.CENTER;
        label.node.color = color;
        return label;
    }

    private createCircleButton(parent: cc.Node, diameter: number, color: cc.Color, text: string) {
        const node = new cc.Node('CircleButton');
        node.parent = parent;
        node.setContentSize(diameter, diameter);
        const graphics = node.addComponent(cc.Graphics);
        graphics.fillColor = color;
        graphics.circle(0, 0, diameter / 2);
        graphics.fill();

        const label = this.createLabelNode(node, text, 20, new cc.Color(255, 255, 255));
        label.node.setPosition(0, 0);
        return { node, label };
    }

    private createMapUI() {
        const size = this.node.getContentSize();
        const topY = size.height / 2 - this.topInset;
        const bottomY = -size.height / 2;
        const edgeX = size.width / 2 - 90;
        this.mapRoot = new cc.Node('MapRoot');
        this.mapRoot.setContentSize(size);
        this.mapRoot.parent = this.node;

        const bg = this.createRectNode(this.mapRoot, size, new cc.Color(191, 219, 254), 'MapBg');
        bg.opacity = 240;
        const bgGlow = this.createRectNode(this.mapRoot, size, new cc.Color(253, 186, 230), 'MapBgGlow');
        bgGlow.opacity = 70;

        const header = new cc.Node('MapHeader');
        header.parent = this.mapRoot;
        header.setPosition(0, topY - 60);

        const avatarNode = this.createCircleButton(header, 52, new cc.Color(255, 255, 255), '');
        avatarNode.node.setPosition(-edgeX, 0);
        avatarNode.label.fontSize = 22;
        avatarNode.label.node.color = new cc.Color(236, 72, 153);
        this.mapAvatarLabel = avatarNode.label;
        avatarNode.node.on(cc.Node.EventType.TOUCH_END, () => this.handleAvatarTap());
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

        const profileBtn = this.createRectNode(this.mapRoot, new cc.Size(88, 32), new cc.Color(255, 255, 255), 'ProfileBtn');
        profileBtn.setPosition(edgeX, topY - 60);
        profileBtn.opacity = 200;
        profileBtn.on(cc.Node.EventType.TOUCH_END, () => this.showProfile());
        const profileLabel = this.createLabelNode(profileBtn, '个人中心', 12, new cc.Color(236, 72, 153));
        profileLabel.node.setPosition(0, 0);

        const scrollRoot = new cc.Node('MapScroll');
        scrollRoot.parent = this.mapRoot;
        const footerY = bottomY + 60;
        const headerY = topY - 60;
        const scrollHeight = Math.max(300, headerY - footerY - 40);
        scrollRoot.setContentSize(size.width, scrollHeight);
        scrollRoot.setPosition(0, footerY + scrollHeight / 2 + 10);
        const scrollMask = scrollRoot.addComponent(cc.Mask);
        scrollMask.type = cc.Mask.Type.RECT;

        this.mapScrollView = scrollRoot.addComponent(cc.ScrollView);
        this.mapScrollView.horizontal = false;
        this.mapScrollView.vertical = true;
        this.mapScrollView.inertia = true;
        this.mapScrollView.brake = 0.5;

        this.mapScrollContent = new cc.Node('MapContent');
        this.mapScrollContent.parent = scrollRoot;
        this.mapScrollContent.setAnchorPoint(0.5, 1);
        const contentHeight = 1400;
        this.mapScrollContent.setContentSize(size.width, contentHeight);
        this.mapScrollContent.setPosition(0, scrollRoot.height / 2);
        this.mapScrollView.content = this.mapScrollContent;

        const path = this.mapScrollContent.addComponent(cc.Graphics);
        path.strokeColor = new cc.Color(255, 255, 255);
        path.lineWidth = 8;
        path.lineCap = cc.Graphics.LineCap.ROUND;

        const levelRoot = new cc.Node('LevelRoot');
        levelRoot.parent = this.mapScrollContent;
        levelRoot.setPosition(0, -80);

        const spacingY = 120;
        for (let i = 0; i < this.totalLevels; i++) {
            const waveOffset = Math.sin(i * 0.8) * 180;
            const y = -i * spacingY;
            if (i === 0) {
                path.moveTo(waveOffset, y);
            } else {
                path.lineTo(waveOffset, y);
            }
            const btn = this.createCircleButton(levelRoot, 66, new cc.Color(244, 114, 182), `${i + 1}`);
            const node = btn.node;
            node.setPosition(waveOffset, y);
            node.on(cc.Node.EventType.TOUCH_END, () => {
                if (i + 1 <= this.user.unlockedLevels) {
                    this.startGame(i + 1);
                }
            });
            this.levelButtons[i] = node;
            this.levelButtonLabels[i] = btn.label;
            const starsLabel = this.createLabelNode(node, '', 12, new cc.Color(255, 255, 255));
            starsLabel.node.setPosition(0, -30);
            this.levelStarsLabels[i] = starsLabel;

            const ring = node.addComponent(cc.Graphics);
            ring.lineWidth = 4;
            ring.strokeColor = new cc.Color(255, 255, 255);
            ring.circle(0, 0, 33);
            ring.stroke();
        }
        path.stroke();

        const backBtn = this.createRectNode(this.mapRoot, new cc.Size(120, 36), new cc.Color(255, 255, 255), 'BackBtn');
        backBtn.setPosition(-edgeX, topY - 110);
        backBtn.opacity = 180;
        backBtn.on(cc.Node.EventType.TOUCH_END, () => this.showHome());
        const backLabel = this.createLabelNode(backBtn, '返回', 12, new cc.Color(107, 114, 128));
        backLabel.node.setPosition(0, 0);

        const footer = this.createRectNode(this.mapRoot, new cc.Size(220, 50), new cc.Color(255, 255, 255), 'MapFooter');
        footer.setPosition(0, bottomY + 40);
        footer.opacity = 220;
        const footerLabel = this.createLabelNode(footer, '糖果谷', 18, new cc.Color(236, 72, 153));
        footerLabel.node.setPosition(0, 0);
    }

    private createProfileUI() {
        const size = this.node.getContentSize();
        const topY = size.height / 2 - this.topInset;
        const bottomY = -size.height / 2;
        const edgeX = size.width / 2 - 90;
        this.profileRoot = new cc.Node('ProfileRoot');
        this.profileRoot.setContentSize(size);
        this.profileRoot.parent = this.node;

        const bg = this.createRectNode(this.profileRoot, size, new cc.Color(244, 114, 182), 'ProfileBg');
        bg.opacity = 235;

        const card = new cc.Node('ProfileCard');
        card.parent = this.profileRoot;
        const cardWidth = Math.min(360, size.width - 80);
        const cardHeight = Math.min(420, size.height - 160);
        card.setContentSize(cardWidth, cardHeight);
        card.setPosition(0, 0);
        const cardBg = card.addComponent(cc.Graphics);
        cardBg.fillColor = new cc.Color(255, 255, 255);
        cardBg.roundRect(-cardWidth / 2, -cardHeight / 2, cardWidth, cardHeight, 24);
        cardBg.fill();

        const avatarWrap = new cc.Node('ProfileAvatar');
        avatarWrap.parent = card;
        avatarWrap.setContentSize(96, 96);
        avatarWrap.setPosition(0, cardHeight / 2 - 80);
        const avatarBg = avatarWrap.addComponent(cc.Graphics);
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
        const scoreCaption = this.createLabelNode(card, '总积分', 12, new cc.Color(107, 114, 128));
        scoreCaption.node.setPosition(-90, -14);
        const starsCaption = this.createLabelNode(card, '星星', 12, new cc.Color(107, 114, 128));
        starsCaption.node.setPosition(90, -14);

        this.profileLevels = this.createLabelNode(card, '0', 20, new cc.Color(139, 92, 246));
        this.profileLevels.node.setPosition(0, -50);
        const levelsCaption = this.createLabelNode(card, '已通关', 12, new cc.Color(107, 114, 128));
        levelsCaption.node.setPosition(0, -75);

        const resetBtn = this.createRectNode(card, new cc.Size(180, 44), new cc.Color(248, 113, 113), 'ResetBtn');
        resetBtn.setPosition(0, -cardHeight / 2 + 60);
        resetBtn.on(cc.Node.EventType.TOUCH_END, () => this.resetUser());
        const resetLabel = this.createLabelNode(resetBtn, '重置进度', 14, new cc.Color(255, 255, 255));
        resetLabel.node.setPosition(0, 0);

        const backBtn = this.createRectNode(this.profileRoot, new cc.Size(120, 36), new cc.Color(255, 255, 255), 'BackBtn');
        backBtn.setPosition(-edgeX, topY - 60);
        backBtn.opacity = 180;
        backBtn.on(cc.Node.EventType.TOUCH_END, () => this.showMap());
        const backLabel = this.createLabelNode(backBtn, '返回', 12, new cc.Color(107, 114, 128));
        backLabel.node.setPosition(0, 0);
    }
}
