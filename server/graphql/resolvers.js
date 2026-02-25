const Task = require("../models/Task");
const pubsub = require("./pubsub");

const resolvers = {
  Query: {
    tasks: async () => await Task.find(),
  },

  Mutation: {
    createTask: async (_, { title }) => {
      const task = await Task.create({ title });

      pubsub.publish("TASK_CREATED", { taskCreated: task });

      return task;
    },

    toggleTask: async (_, { id }) => {
      const task = await Task.findById(id);
      task.completed = !task.completed;
      await task.save();

      pubsub.publish("TASK_UPDATED", { taskUpdated: task });

      return task;
    },

    deleteTask: async (_, { id }) => {
      await Task.findByIdAndDelete(id);

      pubsub.publish("TASK_DELETED", { taskDeleted: id });

      return true;
    },
  },

  Subscription: {
    taskCreated: {
      subscribe: () => pubsub.asyncIterator(["TASK_CREATED"]),
    },
    taskUpdated: {
      subscribe: () => pubsub.asyncIterator(["TASK_UPDATED"]),
    },
    taskDeleted: {
      subscribe: () => pubsub.asyncIterator(["TASK_DELETED"]),
    },
  },
};

module.exports = resolvers;
