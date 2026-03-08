const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// MongoDB Connection      mongodb://localhost:27017/research-papers
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://kamranking232103_db_user:kamran232103@cluster0.0xo05p7.mongodb.net/research-papers';
mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.log('MongoDB connection error:', err));

// User Schema
const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  name: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', userSchema);

// Paper Schema
const paperSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  firstAuthor: { type: String, required: true },
  researchDomain: { 
    type: String, 
    required: true,
    enum: ['Computer Science', 'Biology', 'Physics', 'Chemistry', 'Mathematics', 'Social Sciences']
  },
  readingStage: { 
    type: String, 
    required: true,
    enum: ['Abstract Read', 'Introduction Done', 'Methodology Done', 'Results Analyzed', 'Fully Read', 'Notes Completed']
  },
  citationCount: { type: Number, required: true, default: 0 },
  impactScore: { 
    type: String, 
    required: true,
    enum: ['High Impact', 'Medium Impact', 'Low Impact', 'Unknown']
  },
  dateAdded: { type: Date, default: Date.now }
});

const Paper = mongoose.model('Paper', paperSchema);

// Auth Middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Access token required' });
  }

  jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key', (err, user) => {
    if (err) return res.status(403).json({ message: 'Invalid token' });
    req.user = user;
    next();
  });
};

// Routes

// Auth Routes
app.post('/api/signup', async (req, res) => {
  try {
    const { email, password, name } = req.body;
    
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ email, password: hashedPassword, name });
    await user.save();

    const token = jwt.sign(
      { userId: user._id, email: user.email },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '7d' }
    );

    res.status(201).json({ token, user: { id: user._id, email, name } });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

app.post('/api/signin', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { userId: user._id, email: user.email },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '7d' }
    );

    res.json({ token, user: { id: user._id, email, name: user.name } });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Paper Routes
app.post('/api/papers', authenticateToken, async (req, res) => {
  try {
    const paper = new Paper({
      ...req.body,
      userId: req.user.userId
    });
    await paper.save();
    res.status(201).json(paper);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

app.get('/api/papers', authenticateToken, async (req, res) => {
  try {
    const { 
      readingStage, 
      researchDomain, 
      impactScore, 
      dateAdded 
    } = req.query;

    let query = { userId: req.user.userId };

    if (readingStage) {
      const stages = readingStage.split(',');
      query.readingStage = { $in: stages };
    }

    if (researchDomain) {
      const domains = researchDomain.split(',');
      query.researchDomain = { $in: domains };
    }

    if (impactScore) {
      const scores = impactScore.split(',');
      query.impactScore = { $in: scores };
    }

    if (dateAdded) {
      const now = new Date();
      switch(dateAdded) {
        case 'This Week':
          const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
          query.dateAdded = { $gte: weekAgo };
          break;
        case 'This Month':
          const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
          query.dateAdded = { $gte: monthAgo };
          break;
        case 'Last 3 Months':
          const threeMonthsAgo = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);
          query.dateAdded = { $gte: threeMonthsAgo };
          break;
      }
    }

    const papers = await Paper.find(query).sort({ dateAdded: -1 });
    res.json(papers);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

app.put('/api/papers/:id', authenticateToken, async (req, res) => {
  try {
    const paper = await Paper.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.userId },
      req.body,
      { new: true }
    );
    
    if (!paper) {
      return res.status(404).json({ message: 'Paper not found' });
    }
    
    res.json(paper);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

app.delete('/api/papers/:id', authenticateToken, async (req, res) => {
  try {
    const paper = await Paper.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.userId
    });
    
    if (!paper) {
      return res.status(404).json({ message: 'Paper not found' });
    }
    
    res.json({ message: 'Paper deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

app.get('/api/analytics', authenticateToken, async (req, res) => {
  try {
    const papers = await Paper.find({ userId: req.user.userId });

    // Funnel data
    const readingStages = ['Abstract Read', 'Introduction Done', 'Methodology Done', 'Results Analyzed', 'Fully Read', 'Notes Completed'];
    const funnelData = readingStages.map(stage => ({
      stage,
      count: papers.filter(p => p.readingStage === stage).length
    }));

    // Scatter plot data
    const scatterData = papers.map(p => ({
      citationCount: p.citationCount,
      impactScore: p.impactScore,
      title: p.title
    }));

    // Stacked bar chart data
    const domains = ['Computer Science', 'Biology', 'Physics', 'Chemistry', 'Mathematics', 'Social Sciences'];
    const stackedData = readingStages.map(stage => {
      const obj = { stage };
      domains.forEach(domain => {
        obj[domain] = papers.filter(p => p.readingStage === stage && p.researchDomain === domain).length;
      });
      return obj;
    });

    // Summary statistics
    const totalPapers = papers.length;
    const fullyRead = papers.filter(p => p.readingStage === 'Fully Read' || p.readingStage === 'Notes Completed').length;
    const completionRate = totalPapers > 0 ? ((fullyRead / totalPapers) * 100).toFixed(1) : 0;

    const domainStats = domains.map(domain => {
      const domainPapers = papers.filter(p => p.researchDomain === domain);
      const avgCitations = domainPapers.length > 0 
        ? (domainPapers.reduce((sum, p) => sum + p.citationCount, 0) / domainPapers.length).toFixed(1)
        : 0;
      return {
        domain,
        count: domainPapers.length,
        avgCitations
      };
    });

    res.json({
      funnelData,
      scatterData,
      stackedData,
      summary: {
        totalPapers,
        fullyRead,
        completionRate,
        domainStats
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
