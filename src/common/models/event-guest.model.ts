import {Column, DataType, Model, PrimaryKey, Table, BelongsTo, ForeignKey} from 'sequelize-typescript';
import {Guest} from './guest.model';
import {Event} from './event.model';
import {RSVPStatus} from '../db/enums';

@Table({
  tableName: 'event_guests',
  modelName: 'EventGuest',
  underscored: true,
  timestamps: true,
  paranoid: true
})
export class EventGuest extends Model {
  @PrimaryKey
  @Column({
    type: DataType.UUID,
    allowNull: false,
    defaultValue: DataType.UUIDV4,
    comment: 'Primary key - UUID'
  })
  declare id: string;

  @ForeignKey(() => Guest)
  @Column({
    type: DataType.UUID,
    allowNull: false,
    comment: 'Foreign key to guests table'
  })
  declare guestId: string;

  @ForeignKey(() => Event)
  @Column({
    type: DataType.UUID,
    allowNull: false,
    comment: 'Foreign key to events table'
  })
  declare eventId: string;

  @Column({
    type: DataType.ENUM(...Object.values(RSVPStatus)),
    allowNull: false,
    defaultValue: RSVPStatus.PENDING,
    comment: 'RSVP status for this event'
  })
  declare rsvpStatus: RSVPStatus;

  @Column({
    type: DataType.DATE,
    allowNull: true,
    comment: 'Expected arrival time'
  })
  declare arrivalTime: Date | null;

  @Column({
    type: DataType.DATE,
    allowNull: true,
    comment: 'Expected departure time'
  })
  declare departureTime: Date | null;

  @Column({
    type: DataType.BOOLEAN,
    allowNull: false,
    defaultValue: false,
    comment: 'Whether pickup transportation is needed'
  })
  declare pickupRequired: boolean;

  @Column({
    type: DataType.BOOLEAN,
    allowNull: false,
    defaultValue: false,
    comment: 'Whether drop transportation is needed'
  })
  declare dropRequired: boolean;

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
  @BelongsTo(() => Guest, 'guestId')
  declare guest: Guest;

  @BelongsTo(() => Event, 'eventId')
  declare event: Event;
}
