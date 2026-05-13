import {Column, DataType, Model, PrimaryKey, Table, HasMany} from 'sequelize-typescript';
import {Task} from './task.model';
import {WeddingUser} from './wedding-user.model';

@Table({
  tableName: 'users',
  modelName: 'User',
  underscored: true,
  timestamps: true,
  paranoid: true // Enable soft deletes
})
export class User extends Model {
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
    comment: 'User full name'
  })
  declare name: string;

  @Column({
    type: DataType.STRING(255),
    allowNull: false,
    unique: true,
    comment: 'User email address'
  })
  declare email: string;

  @Column({
    type: DataType.STRING(20),
    allowNull: true,
    comment: 'User phone number (Indian format)'
  })
  declare phone: string | null;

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

  @HasMany(() => Task)
  declare assignedTasks: Task[];
}
