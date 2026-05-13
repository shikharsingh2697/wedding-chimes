import {Column, DataType, Model, PrimaryKey, Table, BelongsTo, HasMany, ForeignKey} from 'sequelize-typescript';
import {Wedding} from './wedding.model';
import {EventGuest} from './event-guest.model';

@Table({
  tableName: 'guests',
  modelName: 'Guest',
  underscored: true,
  timestamps: true,
  paranoid: true
})
export class Guest extends Model {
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
    comment: 'Guest full name'
  })
  declare name: string;

  @Column({
    type: DataType.STRING(20),
    allowNull: true,
    comment: 'Guest phone number (Indian format)'
  })
  declare phone: string | null;

  @Column({
    type: DataType.STRING(255),
    allowNull: true,
    comment: 'Guest email address'
  })
  declare email: string | null;

  @Column({
    type: DataType.STRING(100),
    allowNull: true,
    comment: 'Guest group/family name'
  })
  declare groupName: string | null;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    defaultValue: 1,
    comment: 'Number of guests (including +1s)'
  })
  declare guestCount: number;

  @Column({
    type: DataType.TEXT,
    allowNull: true,
    comment: 'Additional notes about the guest'
  })
  declare remarks: string | null;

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

  @HasMany(() => EventGuest)
  declare eventGuests: EventGuest[];
}
