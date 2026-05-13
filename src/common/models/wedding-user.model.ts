import {Column, DataType, Model, PrimaryKey, Table, BelongsTo, ForeignKey} from 'sequelize-typescript';
import {User} from './user.model';
import {Wedding} from './wedding.model';
import {UserRole} from '../db/enums';

@Table({
  tableName: 'wedding_users',
  modelName: 'WeddingUser',
  underscored: true,
  timestamps: true,
  paranoid: true
})
export class WeddingUser extends Model {
  @PrimaryKey
  @Column({
    type: DataType.UUID,
    allowNull: false,
    defaultValue: DataType.UUIDV4,
    comment: 'Primary key - UUID'
  })
  declare id: string;

  @ForeignKey(() => User)
  @Column({
    type: DataType.UUID,
    allowNull: false,
    comment: 'Foreign key to users table'
  })
  declare userId: string;

  @ForeignKey(() => Wedding)
  @Column({
    type: DataType.UUID,
    allowNull: false,
    comment: 'Foreign key to weddings table'
  })
  declare weddingId: string;

  @Column({
    type: DataType.ENUM(...Object.values(UserRole)),
    allowNull: false,
    comment: 'User role in the wedding'
  })
  declare role: UserRole;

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
  @BelongsTo(() => User, 'userId')
  declare user: User;

  @BelongsTo(() => Wedding, 'weddingId')
  declare wedding: Wedding;
}
