const generatePortalNumber = async (role) => {
  const { PrismaClient } = require('@prisma/client');
  const prisma = new PrismaClient();

  try {
    const year = new Date().getFullYear();
    const prefix = 'ORL';
    const roleCode = role === 'student' ? 'STU' : 'STF';

    // Get the last portal number for this role and year
    const lastUser = await prisma.user.findFirst({
      where: {
        portalNumber: {
          startsWith: `${prefix}-${year}-${roleCode}-`
        }
      },
      orderBy: {
        portalNumber: 'desc'
      }
    });

    let nextNumber = 1;
    if (lastUser) {
      const lastNumber = parseInt(lastUser.portalNumber.split('-')[3]);
      nextNumber = lastNumber + 1;
    }

    const paddedNumber = nextNumber.toString().padStart(4, '0');
    return `${prefix}-${year}-${roleCode}-${paddedNumber}`;
  } finally {
    await prisma.$disconnect();
  }
};

module.exports = { generatePortalNumber };