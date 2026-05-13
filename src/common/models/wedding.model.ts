import {Column, DataType, Model, PrimaryKey, Table, HasMany} from 'sequelize-typescript';
import {WeddingUser} from './wedding-user.model';
import {Event} from './event.model';
import {Guest} from './guest.model';
import {Vendor} from './vendor.model';
import {Expense} from './expense.model';

@Table({
  tableName: 'weddings',
  modelName: 'Wedding',
  underscored: true,
  timestamps: true,
  paranoid: true
})
export class Wedding extends Model {
  @PrimaryKey
  @Column({
    type: DataType.UUID,
    allowNull: false,
    defaultValue: DataType.UUIDV4,
    comment: 'Primary key - UUID'
  })
  declare id: string;

  @Column({
    type: DataType.STRING(255),
    allowNull: false,
    comment: 'Bride full name'
  })
  declare brideName: string;

  @Column({
    type: DataType.STRING(255),
    allowNull: false,
    comment: 'Groom full name'
  })
  declare groomName: string;

  @Column({
    type: DataType.DATEONLY,
    allowNull: false,
    comment: 'Wedding date'
  })
  declare weddingDate: Date;

  @Column({
    type: DataType.DATE(3),
    allowNull: true,
    comment: 'Soft delete timestamp'
  })
  declare deletedAt: Date | null;

  @Column({
    type: DataType.DATE(3),
    allowNull: false,
    defaultValue: DataType.NOW,
    comment: 'Record creation timestamp'
  })
  declare createdAt: Date;

  @Column({
    type: DataType.DATE(3),
    allowNull: false,
    defaultValue: DataType.NOW,
    comment: 'Record last update timestamp'
  })
  declare updatedAt: Date;

  // Associations
  @HasMany(() => WeddingUser)
  declare weddingUsers: WeddingUser[];

  @HasMany(() => Event)
  declare events: Event[];

  @HasMany(() => Guest)
  declare guests: Guest[];

  @HasMany(() => Vendor)
  declare vendors: Vendor[];

  @HasMany(() => Expense)
  declare expenses: Expense[];
}
