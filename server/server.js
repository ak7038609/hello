const express = require('express');
const cors = require('cors');
const fs = require('fs/promises');
const path = require('path');

const app = express();
const port = process.env.PORT || 3001;
const dbPath = path.resolve('./server/db.json');

app.use(cors());
app.use(express.json());

// Middleware to read the database
const readDb = async () => {
  try {
    const data = await fs.readFile(dbPath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    // If the file doesn't exist, create it
    if (error.code === 'ENOENT') {
      await fs.writeFile(dbPath, JSON.stringify({ challenges: [] }), 'utf8');
      return { challenges: [] };
    }
    console.error('Error reading database:', error);
    throw error;
  }
};

// Middleware to write to the database
const writeDb = async (data) => {
  try {
    await fs.writeFile(dbPath, JSON.stringify(data, null, 2), 'utf8');
  } catch (error) {
    console.error('Error writing to database:', error);
    throw error;
  }
};

// Get all challenges
app.get('/api/challenges', async (req, res) => {
  try {
    const db = await readDb();
    res.json(db.challenges);
  } catch {
    res.status(500).json({ error: 'Failed to read challenges' });
  }
});

// Get a single challenge by ID
app.get('/api/challenges/:id', async (req, res) => {
  try {
    const db = await readDb();
    const challenge = db.challenges.find(c => c.id === parseInt(req.params.id, 10));
    if (challenge) {
      res.json(challenge);
    } else {
      res.status(404).json({ error: 'Challenge not found' });
    }
  } catch {
    res.status(500).json({ error: 'Failed to read challenges' });
  }
});

// Create a new challenge
app.post('/api/challenges', async (req, res) => {
  try {
    const db = await readDb();
    const newChallenge = {
      id: db.challenges.length > 0 ? Math.max(...db.challenges.map(c => c.id)) + 1 : 1,
      ...req.body,
    };
    db.challenges.push(newChallenge);
    await writeDb(db);
    res.status(201).json(newChallenge);
  } catch {
    res.status(500).json({ error: 'Failed to create challenge' });
  }
});

// Update a challenge
app.put('/api/challenges/:id', async (req, res) => {
  try {
    const db = await readDb();
    const index = db.challenges.findIndex(c => c.id === parseInt(req.params.id, 10));
    if (index !== -1) {
      db.challenges[index] = { ...db.challenges[index], ...req.body };
      await writeDb(db);
      res.json(db.challenges[index]);
    } else {
      res.status(404).json({ error: 'Challenge not found' });
    }
  } catch {
    res.status(500).json({ error: 'Failed to update challenge' });
  }
});

// Delete a challenge
app.delete('/api/challenges/:id', async (req, res) => {
  try {
    const db = await readDb();
    const index = db.challenges.findIndex(c => c.id === parseInt(req.params.id, 10));
    if (index !== -1) {
      db.challenges.splice(index, 1);
      await writeDb(db);
      res.status(204).send();
    } else {
      res.status(404).json({ error: 'Challenge not found' });
    }
  } catch {
    res.status(500).json({ error: 'Failed to delete challenge' });
  }
});

// Serve frontend in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.resolve('dist')));

  app.get('*', (req, res) => {
    res.sendFile(path.resolve('dist', 'index.html'));
  });
}

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
