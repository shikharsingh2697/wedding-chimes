import {Column, DataType, Model, PrimaryKey, Table, BelongsTo, HasMany, ForeignKey} from 'sequelize-typescript';
import {Wedding} from './wedding.model';
import {Event} from './event.model';
import {Expense} from './expense.model';
import {Task} from './task.model';
import {ServiceType, VendorStatus} from '../db/enums';

@Table({
  tableName: 'vendors',
  modelName: 'Vendor',
  underscored: true,
  timestamps: true,
  paranoid: true
})
export class Vendor extends Model {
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

  @ForeignKey(() => Event)
  @Column({
    type: DataType.UUID,
    allowNull: true,
    comment: 'Foreign key to events table (optional)'
  })
  declare eventId: string | null;

  @Column({
    type: DataType.STRING(255),
    allowNull: false,
    comment: 'Vendor company or person name'
  })
  declare name: string;

  @Column({
    type: DataType.STRING(20),
    allowNull: true,
    comment: 'Vendor phone number (Indian format)'
  })
  declare phone: string | null;

  @Column({
    type: DataType.ENUM(...Object.values(ServiceType)),
    allowNull: false,
    comment: 'Type of service provided'
  })
  declare serviceType: ServiceType;

  @Column({
    type: DataType.ENUM(...Object.values(VendorStatus)),
    allowNull: false,
    defaultValue: VendorStatus.PENDING,
    comment: 'Vendor booking status'
  })
  declare status: VendorStatus;

  @Column({
    type: DataType.TEXT,
    allowNull: true,
    comment: 'Additional notes about the vendor'
  })
  declare notes: string | null;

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

  @BelongsTo(() => Event, 'eventId')
  declare event: Event | null;

  @HasMany(() => Task)
  declare assignedTasks: Task[];

  @HasMany(() => Expense)
  declare expenses: Expense[];
}
