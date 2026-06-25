import Phaser from "phaser";
import { itemName, ITEM_COLORS } from "../data/items.js";
import { GridInventory, type PlacedItem } from "../systems/GridInventory.js";

const CELL = 36;
const PAD = 14;

interface ItemVisual {
  instanceId: number;
  anchor: Phaser.GameObjects.Rectangle;
  cells: Phaser.GameObjects.Rectangle[];
  label: Phaser.GameObjects.Text;
  bboxW: number;
  bboxH: number;
  shape: readonly (readonly boolean[])[];
}

/**
 * TAB-opened inventory modal with drag-to-move and key-based rotation.
 *
 * Controls:
 * - TAB: open/close
 * - Drag item: reposition in grid
 * - R: rotate currently selected item 90° clockwise
 */
export class InventoryModal {
  private readonly scene: Phaser.Scene;
  private readonly inventory: GridInventory;

  private readonly backdrop: Phaser.GameObjects.Rectangle;
  private readonly panel: Phaser.GameObjects.Rectangle;
  private readonly title: Phaser.GameObjects.Text;
  private readonly hint: Phaser.GameObjects.Text;
  private readonly gridGraphics: Phaser.GameObjects.Graphics;

  private open = false;
  private selectedInstanceId: number | null = null;
  private visuals = new Map<number, ItemVisual>();

  constructor(scene: Phaser.Scene, inventory: GridInventory) {
    this.scene = scene;
    this.inventory = inventory;

    const cx = scene.scale.width / 2;
    const cy = scene.scale.height / 2;
    const panelW = PAD * 2 + inventory.cols * CELL + 240;
    const panelH = PAD * 2 + inventory.rows * CELL + 56;

    this.backdrop = scene.add
      .rectangle(0, 0, scene.scale.width, scene.scale.height, 0x000000, 0.62)
      .setOrigin(0)
      .setScrollFactor(0)
      .setDepth(1190);

    this.panel = scene.add
      .rectangle(cx, cy, panelW, panelH, 0x0a131e)
      .setStrokeStyle(2, 0x5f84b0)
      .setScrollFactor(0)
      .setDepth(1191);

    this.title = scene.add
      .text(cx - panelW / 2 + 16, cy - panelH / 2 + 14, "INVENTORY GRID", {
        fontFamily: "monospace",
        fontSize: "16px",
        color: "#b8d2ea",
      })
      .setOrigin(0, 0)
      .setScrollFactor(0)
      .setDepth(1192);

    this.hint = scene.add
      .text(cx - panelW / 2 + 16, cy + panelH / 2 - 22, "TAB Close   Drag Move   R Rotate", {
        fontFamily: "monospace",
        fontSize: "12px",
        color: "#6b8da6",
      })
      .setOrigin(0, 0)
      .setScrollFactor(0)
      .setDepth(1192);

    this.gridGraphics = scene.add.graphics().setScrollFactor(0).setDepth(1192);

    scene.input.on(
      "drag",
      (_p: unknown, obj: Phaser.GameObjects.Rectangle, dx: number, dy: number) => {
        if (!this.open) return;
        const id = obj.getData("invInstanceId") as number | undefined;
        if (id === undefined) return;
        this.selectedInstanceId = id;
        const visual = this.visuals.get(id);
        if (!visual) return;
        visual.anchor.setPosition(dx, dy);
        this.positionVisualCells(visual);
      }
    );

    scene.input.on(
      "dragstart",
      (_p: unknown, obj: Phaser.GameObjects.Rectangle) => {
        const id = obj.getData("invInstanceId") as number | undefined;
        if (id === undefined) return;
        this.selectedInstanceId = id;
      }
    );

    scene.input.on(
      "dragend",
      (_p: unknown, obj: Phaser.GameObjects.Rectangle, _dropped: boolean) => {
        if (!this.open) return;
        const id = obj.getData("invInstanceId") as number | undefined;
        if (id === undefined) return;
        const visual = this.visuals.get(id);
        if (!visual) return;

        const [gx, gy] = this.gridOrigin();
        const topLeftX = visual.anchor.x - visual.bboxW / 2;
        const topLeftY = visual.anchor.y - visual.bboxH / 2;
        const targetCol = Math.round((topLeftX - gx) / CELL);
        const targetRow = Math.round((topLeftY - gy) / CELL);

        this.inventory.moveItem(id, targetRow, targetCol);
        this.refresh();
      }
    );

    this.setVisible(false);
  }

  get isOpen(): boolean {
    return this.open;
  }

  show(): void {
    this.layout();
    this.open = true;
    this.setVisible(true);
    this.refresh();
  }

  hide(): void {
    this.open = false;
    this.selectedInstanceId = null;
    this.destroyItemVisuals();
    this.gridGraphics.clear();
    this.setVisible(false);
  }

  toggle(): void {
    if (this.open) this.hide();
    else this.show();
  }

  refresh(): void {
    if (!this.open) return;
    this.layout();
    this.drawGrid();
    this.destroyItemVisuals();

    for (const item of this.inventory.getItems()) {
      const visual = this.createVisual(item);
      this.visuals.set(item.instanceId, visual);
      this.positionVisualCells(visual);
    }
  }

  rotateSelected(): boolean {
    if (!this.open || this.selectedInstanceId === null) return false;
    const ok = this.inventory.rotateItem(this.selectedInstanceId);
    if (ok) this.refresh();
    return ok;
  }

  private layout(): void {
    const cx = this.scene.scale.width / 2;
    const cy = this.scene.scale.height / 2;
    const panelW = PAD * 2 + this.inventory.cols * CELL + 240;
    const panelH = PAD * 2 + this.inventory.rows * CELL + 56;

    this.backdrop.setSize(this.scene.scale.width, this.scene.scale.height);
    this.panel.setPosition(cx, cy).setSize(panelW, panelH);
    this.title.setPosition(cx - panelW / 2 + 16, cy - panelH / 2 + 14);
    this.hint.setPosition(cx - panelW / 2 + 16, cy + panelH / 2 - 22);
  }

  private gridOrigin(): [number, number] {
    const panelLeft = this.panel.x - this.panel.width / 2;
    const panelTop = this.panel.y - this.panel.height / 2;
    return [panelLeft + PAD + 16, panelTop + 44];
  }

  private drawGrid(): void {
    const [gx, gy] = this.gridOrigin();
    const w = this.inventory.cols * CELL;
    const h = this.inventory.rows * CELL;

    this.gridGraphics.clear();
    this.gridGraphics
      .fillStyle(0x081019, 1)
      .fillRect(gx - 2, gy - 2, w + 4, h + 4)
      .lineStyle(1, 0x22384d, 1)
      .strokeRect(gx - 2, gy - 2, w + 4, h + 4)
      .lineStyle(1, 0x162535, 1);

    for (let c = 0; c <= this.inventory.cols; c++)
      this.gridGraphics.lineBetween(gx + c * CELL, gy, gx + c * CELL, gy + h);
    for (let r = 0; r <= this.inventory.rows; r++)
      this.gridGraphics.lineBetween(gx, gy + r * CELL, gx + w, gy + r * CELL);
  }

  private createVisual(item: PlacedItem): ItemVisual {
    const shape = item.shape;
    const bboxW = Math.max(...shape.map(r => r.length), 0) * CELL;
    const bboxH = shape.length * CELL;

    const anchor = this.scene.add
      .rectangle(0, 0, Math.max(8, bboxW), Math.max(8, bboxH), 0xffffff, 0.001)
      .setDepth(1194)
      .setScrollFactor(0)
      .setInteractive({ draggable: true });
    anchor.setData("invInstanceId", item.instanceId);

    const cells: Phaser.GameObjects.Rectangle[] = [];
    const color = ITEM_COLORS[item.id] ?? 0x668099;
    for (let r = 0; r < shape.length; r++) {
      for (let c = 0; c < (shape[r]?.length ?? 0); c++) {
        if (!shape[r][c]) continue;
        const rect = this.scene.add
          .rectangle(0, 0, CELL - 3, CELL - 3, color, 0.92)
          .setStrokeStyle(1, 0xffffff)
          .setDepth(1193)
          .setScrollFactor(0);
        cells.push(rect);
      }
    }

    const label = this.scene.add
      .text(0, 0, itemName(item.id), {
        fontFamily: "monospace",
        fontSize: "12px",
        color: "#cde0f2",
      })
      .setOrigin(0, 0)
      .setScrollFactor(0)
      .setDepth(1195);

    const [gx, gy] = this.gridOrigin();
    anchor.setPosition(gx + item.col * CELL + bboxW / 2, gy + item.row * CELL + bboxH / 2);

    return { instanceId: item.instanceId, anchor, cells, label, bboxW, bboxH, shape };
  }

  private positionVisualCells(v: ItemVisual): void {
    const topLeftX = v.anchor.x - v.bboxW / 2;
    const topLeftY = v.anchor.y - v.bboxH / 2;

    let idx = 0;
    for (let r = 0; r < v.shape.length; r++) {
      for (let c = 0; c < (v.shape[r]?.length ?? 0); c++) {
        if (!v.shape[r][c]) continue;
        const cell = v.cells[idx++];
        cell.setPosition(topLeftX + c * CELL + CELL / 2, topLeftY + r * CELL + CELL / 2);
      }
    }

    v.label.setPosition(topLeftX + v.bboxW + 8, topLeftY + 2);
  }

  private destroyItemVisuals(): void {
    for (const v of this.visuals.values()) {
      v.anchor.disableInteractive();
      v.anchor.destroy();
      v.cells.forEach(c => c.destroy());
      v.label.destroy();
    }
    this.visuals.clear();
  }

  private setVisible(v: boolean): void {
    this.backdrop.setVisible(v);
    this.panel.setVisible(v);
    this.title.setVisible(v);
    this.hint.setVisible(v);
    this.gridGraphics.setVisible(v);
  }
}
