import mongoose from 'mongoose';

mongoose
  .connect('mongodb://localhost/companydb')
  .then((db) => console.log('Db es connected'))
  .catch((error) => console.log(error));
