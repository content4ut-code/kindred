import 'dotenv/config';
import express from 'express';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const app = express();
const prisma = new PrismaClient({ adapter });
const PORT = 3001;

app.use(express.json());

// GET /api/gigs — list all gigs (with application count)
app.get('/api/gigs', async (_req, res) => {
  try {
    const gigs = await prisma.gig.findMany({
      orderBy: { createdAt: 'desc' },
      include: { _count: { select: { applications: true } } },
    });
    res.json(gigs);
  } catch (error) {
    console.error('Failed to fetch gigs:', error);
    res.status(500).json({ error: 'Failed to fetch gigs' });
  }
});

// GET /api/gigs/:id — single gig
app.get('/api/gigs/:id', async (req, res) => {
  try {
    const gig = await prisma.gig.findUnique({
      where: { id: Number(req.params.id) },
    });
    if (!gig) return res.status(404).json({ error: 'Gig not found' });
    res.json(gig);
  } catch (error) {
    console.error('Failed to fetch gig:', error);
    res.status(500).json({ error: 'Failed to fetch gig' });
  }
});

// POST /api/gigs — create a new gig
app.post('/api/gigs', async (req, res) => {
  try {
    const { title, description, budget, timeline, shortDescription, category, brand, deliverables } = req.body;
    const gig = await prisma.gig.create({
      data: {
        title,
        description,
        budget,
        timeline,
        ...(shortDescription && { shortDescription }),
        ...(category && { category }),
        ...(brand && { brand }),
        ...(deliverables && { deliverables }),
      },
    });
    res.status(201).json(gig);
  } catch (error) {
    console.error('Failed to create gig:', error);
    res.status(500).json({ error: 'Failed to create gig' });
  }
});

// POST /api/applications — apply to a gig
app.post('/api/applications', async (req, res) => {
  try {
    const { gigId, name, email } = req.body;
    const application = await prisma.application.create({
      data: { gigId, name, email },
    });
    res.status(201).json(application);
  } catch (error) {
    console.error('Failed to create application:', error);
    res.status(500).json({ error: 'Failed to create application' });
  }
});

// GET /api/applications?gigId= — list applications for a gig
app.get('/api/applications', async (req, res) => {
  try {
    const gigId = Number(req.query.gigId);
    if (!gigId) return res.status(400).json({ error: 'gigId query parameter is required' });
    const applications = await prisma.application.findMany({
      where: { gigId },
      orderBy: { createdAt: 'desc' },
    });
    res.json(applications);
  } catch (error) {
    console.error('Failed to fetch applications:', error);
    res.status(500).json({ error: 'Failed to fetch applications' });
  }
});

// PATCH /api/applications/:id — accept or reject an applicant
app.patch('/api/applications/:id', async (req, res) => {
  try {
    const { status } = req.body;
    if (!['accepted', 'rejected'].includes(status)) {
      return res.status(400).json({ error: 'Status must be "accepted" or "rejected"' });
    }
    const application = await prisma.application.update({
      where: { id: Number(req.params.id) },
      data: { status },
    });
    res.json(application);
  } catch (error) {
    console.error('Failed to update application:', error);
    res.status(500).json({ error: 'Failed to update application' });
  }
});

// GET /api/applications/by-email?email= — get all applications for an email (with gig info)
app.get('/api/applications/by-email', async (req, res) => {
  try {
    const { email } = req.query;
    if (!email) return res.status(400).json({ error: 'email query parameter is required' });
    const applications = await prisma.application.findMany({
      where: { email },
      orderBy: { createdAt: 'desc' },
      include: { gig: { select: { title: true, brand: true } } },
    });
    res.json(applications);
  } catch (error) {
    console.error('Failed to fetch applications by email:', error);
    res.status(500).json({ error: 'Failed to fetch applications' });
  }
});

app.listen(PORT, () => {
  console.log(`✅ API server running → http://localhost:${PORT}`);
});
