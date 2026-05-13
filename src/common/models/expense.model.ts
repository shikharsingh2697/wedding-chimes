import {Column, DataType, Model, PrimaryKey, Table, BelongsTo, ForeignKey} from 'sequelize-typescript';
import {Wedding} from './wedding.model';
import {Event} from './event.model';
import {Vendor} from './vendor.model';
import {PaymentStatus, ExpenseCategory} from '../db/enums';

@Table({
  tableName: 'expenses',
  modelName: 'Expense',
  underscored: true,
  timestamps: true,
  paranoid: true
})
export class Expense extends Model {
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
    comment: 'Expense description/name'
  })
  declare name: string;

  @Column({
    type: DataType.DECIMAL(12, 2),
    allowNull: false,
    comment: 'Total expense amount'
  })
  declare totalAmount: number;

  @Column({
    type: DataType.DECIMAL(12, 2),
    allowNull: false,
    defaultValue: 0.0,
    comment: 'Amount paid so far'
  })
  declare paidAmount: number;

  @Column({
    type: DataType.ENUM(...Object.values(PaymentStatus)),
    allowNull: false,
    defaultValue: PaymentStatus.PENDING,
    comment: 'Payment status'
  })
  declare paymentStatus: PaymentStatus;

  @Column({
    type: DataType.ENUM(...Object.values(ExpenseCategory)),
    allowNull: false,
    comment: 'Expense category'
  })
  declare category: ExpenseCategory;

  @ForeignKey(() => Event)
  @Column({
    type: DataType.UUID,
    allowNull: true,
    comment: 'Foreign key to events table (optional)'
  })
  declare eventId: string | null;

  @ForeignKey(() => Vendor)
  @Column({
    type: DataType.UUID,
    allowNull: true,
    comment: 'Foreign key to vendors table (optional)'
  })
  declare vendorId: string | null;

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

  @BelongsTo(() => Vendor, 'vendorId')
  declare vendor: Vendor | null;
}
