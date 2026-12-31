const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const {
  GraphQLObjectType,
  GraphQLInputObjectType,
  GraphQLEnumType,
  GraphQLSchema,
  GraphQLString,
  GraphQLInt,
  GraphQLID,
  GraphQLList,
  GraphQLNonNull,
  GraphQLError
} = require('graphql');

const app = express();
const PORT = 4000;

// --- In-Memory Data Store ---
const trains = [
  { id: '1', trainNumber: '12952', name: 'Mumbai Rajdhani', source: 'Delhi', destination: 'Mumbai', availableSeats: 3 },
  { id: '2', trainNumber: '12004', name: 'Lucknow Shatabdi', source: 'Delhi', destination: 'Lucknow', availableSeats: 5 },
  { id: '3', trainNumber: '12302', name: 'Howrah Rajdhani', source: 'Delhi', destination: 'Kolkata', availableSeats: 1 }
];

const passengers = [
  { id: '101', name: 'Aarav Sharma', age: 24 },
  { id: '102', name: 'Priya Verma', age: 28 }
];

const bookings = [
  { pnr: 'PNR1001', trainId: '1', passengerId: '101', seatClass: 'AC_2', status: 'CONFIRMED' }
];

let pnrCounter = 1002;

// --- Enum: SeatClass ---
const SeatClassEnum = new GraphQLEnumType({
  name: 'SeatClass',
  values: {
    SLEEPER: { value: 'SLEEPER' },
    AC_3: { value: 'AC_3' },
    AC_2: { value: 'AC_2' }
  }
});

// --- Object Types ---
const TrainType = new GraphQLObjectType({
  name: 'Train',
  fields: () => ({
    id: { type: new GraphQLNonNull(GraphQLID) },
    trainNumber: { type: new GraphQLNonNull(GraphQLString) },
    name: { type: new GraphQLNonNull(GraphQLString) },
    source: { type: new GraphQLNonNull(GraphQLString) },
    destination: { type: new GraphQLNonNull(GraphQLString) },
    availableSeats: { type: new GraphQLNonNull(GraphQLInt) }
  })
});

const BookingType = new GraphQLObjectType({
  name: 'Booking',
  fields: () => ({
    pnr: { type: new GraphQLNonNull(GraphQLID) },
    seatClass: { type: new GraphQLNonNull(SeatClassEnum) },
    status: { type: new GraphQLNonNull(GraphQLString) },
    // Nested Train resolver
    train: {
      type: TrainType,
      resolve: (booking) => trains.find((t) => t.id === booking.trainId)
    },
    // Nested Passenger resolver
    passenger: {
      type: PassengerType,
      resolve: (booking) => passengers.find((p) => p.id === booking.passengerId)
    }
  })
});

const PassengerType = new GraphQLObjectType({
  name: 'Passenger',
  fields: () => ({
    id: { type: new GraphQLNonNull(GraphQLID) },
    name: { type: new GraphQLNonNull(GraphQLString) },
    age: { type: new GraphQLNonNull(GraphQLInt) },
    // Nested list of bookings for this passenger
    bookings: {
      type: new GraphQLList(BookingType),
      resolve: (passenger) => bookings.filter((b) => b.passengerId === passenger.id)
    }
  })
});

// --- Input Type: BookingInput ---
const BookingInputType = new GraphQLInputObjectType({
  name: 'BookingInput',
  fields: {
    trainId: { type: new GraphQLNonNull(GraphQLID) },
    passengerId: { type: new GraphQLNonNull(GraphQLID) },
    seatClass: { type: new GraphQLNonNull(SeatClassEnum) }
  }
});

// --- Root Query ---
const RootQuery = new GraphQLObjectType({
  name: 'Query',
  fields: {
    searchTrains: {
      type: new GraphQLList(TrainType),
      args: {
        source: { type: new GraphQLNonNull(GraphQLString) },
        destination: { type: new GraphQLNonNull(GraphQLString) }
      },
      resolve: (_, { source, destination }) => {
        return trains.filter(
          (t) =>
            t.source.toLowerCase() === source.toLowerCase() &&
            t.destination.toLowerCase() === destination.toLowerCase()
        );
      }
    },
    bookingByPNR: {
      type: BookingType,
      args: {
        pnr: { type: new GraphQLNonNull(GraphQLID) }
      },
      resolve: (_, { pnr }) => {
        const booking = bookings.find((b) => b.pnr === pnr);
        if (!booking) {
          throw new GraphQLError(`Booking with PNR '${pnr}' not found.`);
        }
        return booking;
      }
    }
  }
});

// --- Root Mutation ---
const RootMutation = new GraphQLObjectType({
  name: 'Mutation',
  fields: {
    bookTicket: {
      type: BookingType,
      args: {
        input: { type: new GraphQLNonNull(BookingInputType) }
      },
      resolve: (_, { input }) => {
        const { trainId, passengerId, seatClass } = input;

        const train = trains.find((t) => t.id === trainId);
        if (!train) {
          throw new GraphQLError(`Train with ID '${trainId}' not found.`);
        }

        const passenger = passengers.find((p) => p.id === passengerId);
        if (!passenger) {
          throw new GraphQLError(`Passenger with ID '${passengerId}' not found.`);
        }

        // Prevent booking if no seats are available
        if (train.availableSeats <= 0) {
          throw new GraphQLError(
            `No seats available on ${train.name} (${train.trainNumber}).`
          );
        }

        // Deduct seat and create booking
        train.availableSeats -= 1;
        const newBooking = {
          pnr: `PNR${pnrCounter++}`,
          trainId,
          passengerId,
          seatClass,
          status: 'CONFIRMED'
        };
        bookings.push(newBooking);

        return newBooking;
      }
    },
    cancelTicket: {
      type: BookingType,
      args: {
        pnr: { type: new GraphQLNonNull(GraphQLID) }
      },
      resolve: (_, { pnr }) => {
        const booking = bookings.find((b) => b.pnr === pnr);
        if (!booking) {
          throw new GraphQLError(`Booking with PNR '${pnr}' not found.`);
        }

        if (booking.status === 'CANCELLED') {
          throw new GraphQLError(`Booking '${pnr}' is already cancelled.`);
        }

        // Restore seat count and mark cancelled
        const train = trains.find((t) => t.id === booking.trainId);
        if (train) {
          train.availableSeats += 1;
        }
        booking.status = 'CANCELLED';

        return booking;
      }
    }
  }
});

// --- Schema ---
const schema = new GraphQLSchema({
  query: RootQuery,
  mutation: RootMutation
});

app.use(
  '/graphql',
  graphqlHTTP({
    schema,
    graphiql: true
  })
);

app.listen(PORT, () => {
  console.log(`Railway GraphQL API running at http://localhost:${PORT}/graphql`);
});