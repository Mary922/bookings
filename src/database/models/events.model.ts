import { DataTypes, Model, Optional, Sequelize } from "sequelize";

interface IEventAttributes {
    id?: number,
    name: string,
    total_seats: number
}

interface IEventCreationAttributes extends Optional<IEventAttributes, 'id'> { }

class EventModel extends Model<IEventAttributes> implements IEventAttributes {
    declare id: number;
    declare name: string;
    declare total_seats: number;
}

export function initEventsModel(sequelize: Sequelize): void {
    EventModel.init({
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false,
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: {
                notEmpty: true,
                len: [1, 255]
            }
        },
        total_seats: {
            type: DataTypes.INTEGER,
            allowNull: false,
            validate: {
                min: 1
            }
        }
    }, {
        sequelize, 
        tableName: 'events', 
        modelName: 'EventModel', 
        timestamps: false
    })
}

export { EventModel }