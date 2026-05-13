import {QueryInterface, DataTypes} from 'sequelize';

const up = async (queryInterface: QueryInterface) => {
  await queryInterface.sequelize.transaction(async (transaction) => {
    await queryInterface.createTable(
      'vendors',
      {
        id: {
          type: DataTypes.UUID,
          primaryKey: true,
          allowNull: false,
          defaultValue: DataTypes.UUIDV4,
          comment: 'Primary key - UUID'
        },
        wedding_id: {
          type: DataTypes.UUID,
          allowNull: false,
          comment: 'Foreign key to weddings table'
        },
        event_id: {
          type: DataTypes.UUID,
          allowNull: true,
          comment: 'Foreign key to events table (optional)'
        },
        name: {
          type: DataTypes.STRING(255),
          allowNull: false,
          comment: 'Vendor company or person name'
        },
        phone: {
          type: DataTypes.STRING(20),
          allowNull: true,
          comment: 'Vendor phone number (Indian format)'
        },
        service_type: {
          type: DataTypes.ENUM(
            'CATERING',
            'PHOTOGRAPHY',
            'VIDEOGRAPHY',
            'DECORATION',
            'MUSIC',
            'VENUE',
            'TRANSPORT',
            'CLOTHING',
            'JEWELRY',
            'MAKEUP',
            'OTHER'
          ),
          allowNull: false,
          comment: 'Type of service provided'
        },
        status: {
          type: DataTypes.ENUM('PENDING', 'CONFIRMED', 'CANCELLED', 'COMPLETED'),
          allowNull: false,
          defaultValue: 'PENDING',
          comment: 'Vendor booking status'
        },
        notes: {
          type: DataTypes.TEXT,
          allowNull: true,
          comment: 'Additional notes about the vendor'
        },
        deleted_at: {
          type: DataTypes.DATE(3),
          allowNull: true,
          comment: 'Soft delete timestamp'
        },
        created_at: {
          type: DataTypes.DATE(3),
          allowNull: false,
          defaultValue: DataTypes.NOW,
          comment: 'Record creation timestamp'
        },
        updated_at: {
          type: DataTypes.DATE(3),
          allowNull: false,
          defaultValue: DataTypes.NOW,
          comment: 'Record last update timestamp'
        }
      },
      {transaction}
    );

    await queryInterface.addConstraint('vendors', {
      fields: ['wedding_id'],
      type: 'foreign key',
      name: 'vendors_wedding_id_fkey',
      references: {
        table: 'weddings',
        field: 'id'
      },
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE',
      transaction
    });

    await queryInterface.addConstraint('vendors', {
      fields: ['event_id'],
      type: 'foreign key',
      name: 'vendors_event_id_fkey',
      references: {
        table: 'events',
        field: 'id'
      },
      onDelete: 'SET NULL',
      onUpdate: 'CASCADE',
      transaction
    });

    await queryInterface.addIndex('vendors', ['wedding_id'], {
      name: 'vendors_wedding_id_idx',
      transaction
    });

    await queryInterface.addIndex('vendors', ['event_id'], {
      name: 'vendors_event_id_idx',
      transaction
    });

    await queryInterface.addIndex('vendors', ['service_type'], {
      name: 'vendors_service_type_idx',
      transaction
    });
  });
};

const down = async (queryInterface: QueryInterface) => {
  await queryInterface.sequelize.transaction(async (transaction) => {
    await queryInterface.dropTable('vendors', {transaction});
  });
};

export {up, down};
