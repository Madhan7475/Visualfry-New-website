const mongoose = require('mongoose');
const Work = require('./models/Work');
const Quote = require('./models/Quote');
const Contact = require('./models/Contact');
const Project = require('./models/Project');
const Invoice = require('./models/Invoice');
const {
  initialWorks, initialQuotes, initialContacts,
  initialProjects, initialInvoices
} = require('../domain-app/src/admin/data/seed');

async function seedDatabase() {
  try {
    console.log('Starting database seeding...');

    const seedData = [
      { model: Work, data: initialWorks },
      { model: Quote, data: initialQuotes },
      { model: Contact, data: initialContacts },
      { model: Project, data: initialProjects },
      { model: Invoice, data: initialInvoices },
    ];

    for (const { model, data } of seedData) {
      const count = await model.countDocuments();
      if (count === 0) {
        console.log(`Seeding ${model.modelName}...`);
        // Remove IDs if present to let MongoDB generate _id
        const sanitizedData = data.map(item => {
          const { id, ...rest } = item;

          // Special handling for Invoices: map 'id' to 'invoiceId'
          if (model.modelName === 'Invoice') {
            return { ...rest, invoiceId: id };
          }

          return rest;
        });
        await model.insertMany(sanitizedData);
        console.log(`Successfully seeded ${model.modelName}.`);
      } else {
        console.log(`${model.modelName} already has data, skipping seed.`);
      }
    }

    console.log('Database seeding complete.');
  } catch (err) {
    console.error('Error during seeding:', err);
  }
}

module.exports = seedDatabase;
