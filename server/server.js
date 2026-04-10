const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

console.log('Starting server...');

const mongoURI = 'mongodb://mbuyikosi_db_user:LQoiqShTeSWSjEJu@ac-xcmtizx-shard-00-00.rwdg25i.mongodb.net:27017,ac-xcmtizx-shard-00-01.rwdg25i.mongodb.net:27017,ac-xcmtizx-shard-00-02.rwdg25i.mongodb.net:27017/?ssl=true&replicaSet=atlas-13wlze-shard-0&authSource=admin&appName=Cluster0';

mongoose.connect(mongoURI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log('MongoDB Error:', err.message));

app.use('/api/auth', require('./routes/auth'));
app.use('/api/activities', require('./routes/activities'));
app.use('/api/insights', require('./routes/insights'));

console.log('Routes loaded');

const PORT = 5000;
app.listen(PORT, () => console.log('Server running on port ' + PORT));