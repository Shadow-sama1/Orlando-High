const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const PDFDocument = require('pdfkit');

const calculateGrade = (score) => {
  if (score >= 70) return 'A';
  if (score >= 60) return 'B';
  if (score >= 50) return 'C';
  if (score >= 45) return 'D';
  return 'F';
};

const createResult = async (req, res) => {
  try {
    const { studentId, subject, score, term, session } = req.body;
    const grade = calculateGrade(score);

    const result = await prisma.result.create({
      data: {
        studentId,
        subject,
        score,
        grade,
        term,
        session
      }
    });
    res.status(201).json(result);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

const getResultsByStudent = async (req, res) => {
  try {
    const results = await prisma.result.findMany({
      where: { studentId: req.params.id }
    });
    res.json(results);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

const updateResult = async (req, res) => {
  try {
    const { subject, score, term, session } = req.body;
    const grade = calculateGrade(score);

    const result = await prisma.result.update({
      where: { id: req.params.id },
      data: { subject, score, grade, term, session }
    });
    res.json(result);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

const deleteResult = async (req, res) => {
  try {
    await prisma.result.delete({ where: { id: req.params.id } });
    res.json({ message: 'Result deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

const downloadReport = async (req, res) => {
  try {
    const user = await prisma.user.findUnique({ where: { id: req.params.id } });
    if (!user) return res.status(404).json({ message: 'User not found' });

    const results = await prisma.result.findMany({ where: { studentId: req.params.id } });

    const doc = new PDFDocument();
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=${user.portalNumber}_report.pdf`);
    doc.pipe(res);

    doc.fontSize(20).text('Orlando High School', { align: 'center' });
    doc.fontSize(16).text('Student Report', { align: 'center' });
    doc.moveDown();
    doc.fontSize(12).text(`Name: ${user.fullName}`);
    doc.text(`Portal Number: ${user.portalNumber}`);
    doc.moveDown();

    results.forEach(result => {
      doc.text(`Subject: ${result.subject}, Score: ${result.score}, Grade: ${result.grade}, Term: ${result.term}, Session: ${result.session}`);
    });

    doc.end();
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

const getAllResults = async (req, res) => {
  try {
    const results = await prisma.result.findMany({
      include: {
        student: {
          select: {
            fullName: true,
            portalNumber: true
          }
        }
      }
    });
    res.json(results);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { createResult, getResultsByStudent, getAllResults, updateResult, deleteResult, downloadReport };