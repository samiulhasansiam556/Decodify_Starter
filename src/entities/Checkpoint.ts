
import Phaser from 'phaser';
import { DEPTH } from '@/config/game';
import { TEX } from '@/core/textures';
import type { GameScene } from '@/scenes/GameScene';

export class Checkpoint extends Phaser.Physics.Arcade.Image {
  declare body: Phaser.Physics.Arcade.StaticBody;

  private activated = false;

  constructor(scene: GameScene, x: number, y: number) {
    super(scene, x, y, TEX.npc);
    scene.add.existing(this);
    scene.physics.add.existing(this, true);

    this.setDepth(DEPTH.items);
    this.setTint(0x65c9ff);
    this.body.setSize(24, 28);
    this.body.setOffset(4, 2);

    scene.groups.checkpoints.add(this);
  }

  activate(): boolean {
    if (this.activated) return false;

    this.activated = true;
    this.setTint(0x7ef2d0);
    this.setScale(1.2);

    this.scene.tweens.add({
      targets: this,
      scale: 1,
      duration: 180,
      ease: 'Back.Out',
    });

    return true;
  }
}
