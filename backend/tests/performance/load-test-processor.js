// Artillery processor for load testing
// This file can be used to add custom logic, data generation, etc.

module.exports = {
  generateRandomString: () => {
    return Math.random().toString(36).substring(2, 15);
  },
};

