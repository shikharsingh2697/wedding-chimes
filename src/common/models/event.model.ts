import {Column, DataType, Model, PrimaryKey, Table, BelongsTo, HasMany, ForeignKey} from 'sequelize-typescript';
import {Wedding} from './wedding.model';
import {EventGuest} from './event-guest.model';
import {Task} from './task.model';
import {Expense} from './expense.model';
import {Vendor} from './vendor.model';

@Table({
  tableName: 'events',
  modelName: 'Event',
  underscored: true,
  timestamps: true,
  paranoid: true
})
export class Event extends Model {
  @PrimaryKey
  @Column({
    type: DataType.UUID,
    allowNull: false,
    defaultValue: DataType.UUIDV4,
    comment: 'Primary key - UUID'
  })
  declare id: string;

  @ForeignKey(() => Wedding)
  @Column({
    type: DataType.UUID,
    allowNull: false,
    comment: 'Foreign key to weddings table'
  })
  declare weddingId: string;

  @Column({
    type: DataType.STRING(255),
    allowNull: false,
    comment: 'Event name'
  })
  declare name: string;

  @Column({
    type: DataType.DATE,
    allowNull: false,
    comment: 'Event date and time'
  })
  declare eventDate: Date;

  @Column({
    type: DataType.STRING(500),
    allowNull: true,
    comment: 'Event location'
  })
  declare location: string | null;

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
  @BelongsTo(() => Wedding, 'weddingId')
  declare wedding: Wedding;

  @HasMany(() => Task)
  declare tasks: Task[];

  @HasMany(() => Vendor)
  declare vendors: Vendor[];

  @HasMany(() => EventGuest)
  declare eventGuests: EventGuest[];

  @HasMany(() => Expense)
  declare expenses: Expense[];
}
