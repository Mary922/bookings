import { sequelize } from "./connection";
import { Sequelize } from "sequelize";
import { BookingModel, initBookingsModel } from "./models/bookings.model";
import { EventModel, initEventsModel } from "./models/events.model";


export function initModels(sequelize: Sequelize) {
  initEventsModel(sequelize);
  initBookingsModel(sequelize);

  EventModel.hasMany(BookingModel, { foreignKey: 'event_id', as: 'bookings' });
  BookingModel.belongsTo(EventModel, { foreignKey: 'event_id', as: 'event' });

  return {
    BookingModel,
    Event
  };
}

export const initializeDatabase = async (): Promise<void> => {
  try {
    await sequelize.authenticate();
    console.log('Connection to the database has been established successfully.');

    //для дев режима, для прода нужны миграции
    await sequelize.sync({ alter: true });
    console.log('Database synchronized successfully.');
  } catch (error) {
    console.error('Unable to connect to the database:', error);
    throw error;
  }
};

export { EventModel, BookingModel }

