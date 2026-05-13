import {Column, DataType, Model, PrimaryKey, Table, BelongsTo, ForeignKey} from 'sequelize-typescript';
import {Event} from './event.model';
import {Vendor} from './vendor.model';
import {User} from './user.model';
import {TaskStatus} from '../db/enums';

@Table({
  tableName: 'tasks',
  modelName: 'Task',
  underscored: true,
  timestamps: true,
  paranoid: true
})
export class Task extends Model {
  @PrimaryKey
  @Column({
    type: DataType.UUID,
    allowNull: false,
    defaultValue: DataType.UUIDV4,
    comment: 'Primary key - UUID'
  })
  declare id: string;

  @ForeignKey(() => Event)
  @Column({
    type: DataType.UUID,
    allowNull: false,
    comment: 'Foreign key to events table'
  })
  declare eventId: string;

  @Column({
    type: DataType.STRING(255),
    allowNull: false,
    comment: 'Task name/title'
  })
  declare name: string;

  @Column({
    type: DataType.TEXT,
    allowNull: true,
    comment: 'Task description'
  })
  declare description: string | null;

  @Column({
    type: DataType.DATE,
    allowNull: true,
    comment: 'Estimated time for task completion'
  })
  declare eta: Date | null;

  @Column({
    type: DataType.ENUM(...Object.values(TaskStatus)),
    allowNull: false,
    defaultValue: TaskStatus.PENDING,
    comment: 'Task status'
  })
  declare status: TaskStatus;

  @ForeignKey(() => Vendor)
  @Column({
    type: DataType.UUID,
    allowNull: true,
    comment: 'Foreign key to vendors table (optional)'
  })
  declare assignedVendorId: string | null;

  @ForeignKey(() => User)
  @Column({
    type: DataType.UUID,
    allowNull: true,
    comment: 'Foreign key to users table (optional)'
  })
  declare assignedUserId: string | null;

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
  @BelongsTo(() => Event, 'eventId')
  declare event: Event;

  @BelongsTo(() => Vendor, 'assignedVendorId')
  declare assignedVendor: Vendor | null;

  @BelongsTo(() => User, 'assignedUserId')
  declare assignedUser: User | null;
}
