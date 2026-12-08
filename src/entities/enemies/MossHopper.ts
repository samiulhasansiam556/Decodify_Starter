
import { TEX } from '@/core/textures';
import { Enemy } from '@/entities/Enemy';
import type { GameScene } from '@/scenes/GameScene';

export class MossHopper extends Enemy {
  private dir = -1;
  private nextHopAt = 0;

  constructor(scene: GameScene, x: number, y: number) {
    super(scene, x, y, TEX.walker, 0);

    this.body.setSize(24, 26);
    this.body.setOffset(4, 6);

    this.speed = 48;
    this.points = 175;

    this.setTint(0x75d66b);
    this.play('walker-walk');

    scene.groups.enemies.add(this);
  }

  protected tick(time: number): void {
    if (this.body.blocked.left) this.dir = 1;
    if (this.body.blocked.right) this.dir = -1;

    const level = (this.scene as GameScene).level;

    if (level) {
      const aheadX = this.x + this.dir * (this.body.halfWidth + 4);
      const footY = this.body.bottom + 4;

      if (!level.isSolidAt(aheadX, footY)) {
        this.dir *= -1;
      }
    }

    this.setVelocityX(this.dir * this.speed);
    this.setFlipX(this.dir > 0);

    if (this.body.blocked.down && time >= this.nextHopAt) {
      this.setVelocityY(-260);
      this.nextHopAt = time + 1300;
    }
  }
}
