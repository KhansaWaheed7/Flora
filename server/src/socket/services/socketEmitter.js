// NOTE: `../index` is required lazily (inside the function) on purpose.
// A top-level require creates a circular dependency:
//   socketEmitter -> socket/index -> chat.events -> message.service
//   -> notification.service -> socketEmitter
// which leaves `createNotification` undefined inside message.service and makes
// every sendMessage() throw AFTER the message was saved (so it only showed up
// after a page reload and was never broadcast in real time).
const getIO = () => require("../index").getIO();

const emitToRoom = (roomId, event, data) => {
  try {
    getIO().to(roomId.toString()).emit(event, data);
  } catch (error) {
    console.warn("Socket room event could not be emitted:", error.message);
  }
};

const emitToUser = (userId, event, data) => {
  if (!userId) return;
  try {
    getIO().to(`user:${userId.toString()}`).emit(event, data);
  } catch (error) {
    console.warn("Socket event could not be emitted:", error.message);
  }
};

module.exports = { emitToRoom, emitToUser };
