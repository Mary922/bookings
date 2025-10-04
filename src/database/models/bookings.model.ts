import { DataTypes, Model, Optional, Sequelize } from "sequelize";

interface IBookingAttributes {
    id?: number,
    event_id: number,
    user_id: string,
    created_at?: number
}


class BookingModel extends Model<IBookingAttributes> implements IBookingAttributes {
    declare id: number;
    declare event_id: number;
    declare user_id: string;
    declare created_at: number;
}

export function initBookingsModel(sequelize: Sequelize): void {
    BookingModel.init({
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false,
        },
        event_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'events',
                key: 'id'
            }
        },
        user_id: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: {
                notEmpty: true
            }
        },
        created_at: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: DataTypes.NOW
        }
    }, {
        sequelize, 
        tableName: 'bookings', 
        modelName: 'Booking', 
        timestamps: false,
        indexes: [
          // уникальность одного бронирования на пользователя в рамках события
          {
            unique: true,
            name: 'idx_uniq_bookings_event_user',
            fields: [{ name: 'event_id' }, { name: 'user_id' }],
          },
          { 
            name: 'idx_bookings_event',
            fields: [{ name: 'event_id' }] 
        },
        ],
    })
}

export { BookingModel }