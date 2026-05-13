import {QueryInterface, DataTypes} from 'sequelize';

const up = async (queryInterface: QueryInterface) => {
  await queryInterface.sequelize.transaction(async (transaction) => {
    await queryInterface.createTable(
      'expenses',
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
        name: {
          type: DataTypes.STRING(255),
          allowNull: false,
          comment: 'Expense description/name'
        },
        total_amount: {
          type: DataTypes.DECIMAL(12, 2),
          allowNull: false,
          comment: 'Total expense amount'
        },
        paid_amount: {
          type: DataTypes.DECIMAL(12, 2),
          allowNull: false,
          defaultValue: 0.0,
          comment: 'Amount paid so far'
        },
        payment_status: {
          type: DataTypes.ENUM('PENDING', 'PARTIAL', 'PAID', 'OVERDUE'),
          allowNull: false,
          defaultValue: 'PENDING',
          comment: 'Payment status'
        },
        category: {
          type: DataTypes.ENUM(
            'VENUE',
            'CATERING',
            'PHOTOGRAPHY',
            'VIDEOGRAPHY',
            'DECORATION',
            'MUSIC',
            'CLOTHING',
            'JEWELRY',
            'MAKEUP',
            'TRANSPORT',
            'GIFTS',
            'OTHER'
          ),
          allowNull: false,
          comment: 'Expense category'
        },
        event_id: {
          type: DataTypes.UUID,
          allowNull: true,
          comment: 'Foreign key to events table (optional)'
        },
        vendor_id: {
          type: DataTypes.UUID,
          allowNull: true,
          comment: 'Foreign key to vendors table (optional)'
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

    await queryInterface.addConstraint('expenses', {
      fields: ['wedding_id'],
      type: 'foreign key',
      name: 'expenses_wedding_id_fkey',
      references: {
        table: 'weddings',
        field: 'id'
      },
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE',
      transaction
    });

    await queryInterface.addConstraint('expenses', {
      fields: ['event_id'],
      type: 'foreign key',
      name: 'expenses_event_id_fkey',
      references: {
        table: 'events',
        field: 'id'
      },
      onDelete: 'SET NULL',
      onUpdate: 'CASCADE',
      transaction
    });

    await queryInterface.addConstraint('expenses', {
      fields: ['vendor_id'],
      type: 'foreign key',
      name: 'expenses_vendor_id_fkey',
      references: {
        table: 'vendors',
        field: 'id'
      },
      onDelete: 'SET NULL',
      onUpdate: 'CASCADE',
      transaction
    });

    await queryInterface.addIndex('expenses', ['wedding_id'], {
      name: 'expenses_wedding_id_idx',
      transaction
    });

    await queryInterface.addIndex('expenses', ['event_id'], {
      name: 'expenses_event_id_idx',
      transaction
    });

    await queryInterface.addIndex('expenses', ['vendor_id'], {
      name: 'expenses_vendor_id_idx',
      transaction
    });

    await queryInterface.addIndex('expenses', ['category'], {
      name: 'expenses_category_idx',
      transaction
    });

    await queryInterface.addIndex('expenses', ['payment_status'], {
      name: 'expenses_payment_status_idx',
      transaction
    });
  });
};

const down = async (queryInterface: QueryInterface) => {
  await queryInterface.sequelize.transaction(async (transaction) => {
    await queryInterface.dropTable('expenses', {transaction});
  });
};

export {up, down};
